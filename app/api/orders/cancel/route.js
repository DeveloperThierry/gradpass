import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { userId, has } = getAuth(request);
    const {orderId} = await request.json();
    if (!userId) {
      return NextResponse.json({ error: "not authorized" }, { status: 401 });
    }
    if (!orderId) {
      return NextResponse.json(
        { error: "order id not provided" },
        { status: 401 }
      );
    }

    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId,
        status: "ORDER_PLACED",
      },
      include: {
        orderItems: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Active reservation not found" }, { status: 404 });
    }

    const productIds = order.orderItems.map((item) => item.productId)
    await prisma.$transaction(async (tx) => {
        await tx.orderItem.deleteMany({
          where: { orderId: order.id },
        });
  
        await tx.order.delete({
          where: { id: order.id },
        });
  
        await tx.product.updateMany({
          where: { id: { in: productIds } },
          data: { inStock: true },
        });
      });
    return NextResponse.json({ message: "Order Cancelled Successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error.code || error.message },
      { status: 400 }
    );
  }
}
