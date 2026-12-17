import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { PaymentMethod } from "@prisma/client";
import { NextResponse } from "next/server";
import Stripe from "stripe";

//handle order submit
export async function POST(request) {
  try {
    const { userId, has } = getAuth(request);
    if (!userId) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 });
    }

    const { items, couponCode, paymentMethod } =
      await request.json();

    //Check if all required fields are present
    if (
      !paymentMethod ||
      !items ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "missing order details" },
        { status: 401 }
      );
    }

    if (items.some(i => i.quantity !== 1)) return NextResponse.json({ error: 'Quantity must be exactly 1' }, { status: 400 });

    // Reject duplicate IDs in one request.
    const productIds = items.map((item) => item.id);
    if (new Set(productIds).size !== productIds.length) {
      return NextResponse.json(
        { error: "Duplicate tickets in order" },
        { status: 400 }
      );
    }
    //Temporarily disabled stripe payment
    if(paymentMethod === 'STRIPE') return NextResponse.json({ error: 'Stripe payments temporarily disabled' }, { status: 400 })

      
      let coupon = null;
      
      if (couponCode) {
        coupon = await prisma.coupon.findUnique({
          where: { code: couponCode },
        });
      
        if (!coupon) {
          return NextResponse.json({ error: "Coupon not found" }, { status: 404 });
        }
      }
      //check if coupon is applicable for new user
      if (couponCode && coupon.forNewUser) {
      const userorders = await prisma.order.findMany({ where: { userId } });
      if (userorders.length > 0) {
        return NextResponse.json(
          { error: "Coupon only valid for new users" },
          { status: 400 }
        );
      }
    }
    
    const hasPlusPlan = has({ plan: "plus" });
    
    //check if coupon is applicable for member
    if (couponCode && coupon.forMember) {
      if (!hasPlusPlan)
        return NextResponse.json(
          { error: "Coupon valid for new users" },
          { status: 400 }
        );
    }

    const result = await prisma.$transaction(
      async (tx) => {
        // Limit 5 tickets per user
        const existingItems = await tx.orderItem.count({
          where: { order: { userId } },
        });
        
        if (existingItems + items.length > 5) {
          // return NextResponse.json(
          //   { error: "LIMIT EXCEEDED: Only 5 tickets allowed" },
          //   { status: 400 }
          // );
          throw new Error("TICKET_LIMIT_EXCEEDED")
        }

    
        // Group orders by storeId using a Map
        const ordersByStore = new Map()
        
        for(const item of items){
          const product = await tx.product.findUnique({where:{id:item.id}, include: { store: true }})
          if (!product || !product.inStock) {
            // return NextResponse.json(
            //   { error: "Ticket unavailable" },
            //   { status: 409 }
            // );
            throw new Error("TICKET_UNAVAILABLE")
          }
          if (product.store.userId === userId) {
            throw new Error("CANNOT_BUY_OWN_LISTING");
          }
          const storeId = product.storeId
          if(!ordersByStore.has(storeId)){
            ordersByStore.set(storeId, [])
        }
        const store = await tx.store.findUnique({ where: { id: storeId } });
        const sellerAddress = await tx.address.findFirst({ where: { userId: store.userId } });
        ordersByStore.get(storeId).push({...item, price:product.price, addressId:sellerAddress.id})
    }
    let orderIds = []
    let fullAmount = 0
    let isShippingFeeAdded = false
      
      // Create orders for each seller
      for(const [storeId, sellerItems] of ordersByStore.entries()){
        let total = sellerItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)
        
        if(couponCode){
          total -= (total * coupon.discount) / 100
        }
        // if(!hasPlusPlan && !isShippingFeeAdded){
          //     total += 5
          //     isShippingFeeAdded = true
          // }
          
          fullAmount += parseFloat(total.toFixed(2))
          
          
          const order = await tx.order.create({
            data:{
              userId,
              storeId,
              addressId: sellerItems[0].addressId,
              total:parseFloat(total.toFixed(2)),
              paymentMethod,
              isCouponUsed: coupon ? true : false,
              coupon: coupon ? coupon : {},
              orderItems : {
                create: sellerItems.map(item => ({
                  productId: item.id,
                  quantity: item.quantity,
                  price: item.price
                }))
              }
            }
          })
          orderIds.push(order.id)
        }
        // if(paymentMethod === "STRIPE"){
          //   const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
          //   const origin = await request.headers.get('origin')
          
          //   const session = await stripe.checkout.sessions.create({
            //     // payment_method_types:['card'],
            //     line_items:[{
              //       price_data:{
    //         currency:'usd',
    //         product_data:{
      //           name:'Order'
      //         },unit_amount:Math.round(fullAmount * 100)
      //       },
      //       quantity:1
      //     }],
      //     expires_at:Math.floor(Date.now() / 1000) + 30 * 60, //current time + 30 minutes
      //     mode:'payment',
      //     success_url:`${origin}/loading?nextUrl=orders`,
      //     cancel_url:`${origin}/cart`,
      //     metadata:{
        //       orderIds: orderIds.join(','),
        //       userId,
        //       appId:'gradpass'
        //     }
        //   })
        //   return NextResponse.json({session})
        // }
        
        //ticket unavailable
        await tx.product.updateMany({
          where: { id: { in: items.map(i => i.id) }, inStock: true },
          data: { inStock: false }
        });
        
        
        //clear cart
        await tx.user.update({
          where:{id:userId},
          data:{cart:{}}
        })
        
      },
      {
        // Helps protect the ticket limit when concurrent orders are submitted.
        isolationLevel: "Serializable"
      }
    )
    return NextResponse.json({message:'Orders Placed Successfully', orders:result})
  } catch (error) {
    if (error.message === "TICKET_UNAVAILABLE") {
      return NextResponse.json({ error: "Ticket unavailable" }, { status: 409 });
    }
    if (error.message === "CANNOT_BUY_OWN_LISTING") {
      return NextResponse.json(
        { error: "You can't reserve your own ticket" },
        { status: 403 }
      );
    }
  
    if (error.message === "TICKET_LIMIT_EXCEEDED") {
      return NextResponse.json(
        { error: "Only 5 tickets allowed" },
        { status: 400 }
      );
    }
  
    if (error.code === "P2034") {
      // Serializable transaction conflict; client can retry the request.
      return NextResponse.json(
        { error: "Order conflict; please try again" },
        { status: 409 }
      );
    }
  
    console.error(error);
    return NextResponse.json({ error: "Could not place order" }, { status: 500 });
  }
}


//Get all orders for a user
export async function GET(request){
    try {
        const {userId, has} = getAuth(request)

        if (!userId) {
          return NextResponse.json({ error: "not authorized" }, { status: 401 });
        }

        const orders = await prisma.order.findMany({
            where:{userId, OR:[
                {paymentMethod:PaymentMethod.COD},
                {AND:[{paymentMethod: PaymentMethod.STRIPE}, {isPaid:true}]}
            ]},
            include: {
                orderItems:{include:{product:true}},
                address:true
            },
            orderBy:{createdAt:'desc'}
        })
        return NextResponse.json({orders})
    } catch (error){
        console.error(error)
        return NextResponse.json({error:error.message}, {status:400})
    }
}