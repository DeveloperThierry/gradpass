import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import { neonConfig } from '@neondatabase/serverless'
const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL,
})

const prisma = new PrismaClient({ adapter })

async function main() {
    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          id: "test-user-001",
          name: "Test User",
          email: "test-user@example.invalid",
          image: "https://ik.imagekit.io/thiagge/products/profile-no-bg.png",
        },
      });
  
      const store = await tx.store.create({
        data: {
          userId: user.id,
          name: "Mock Graduation Store",
          username: "mock-grad-store",
          email: "mock-store@example.invalid",
          contact: "000-000-0000",
          logo: "https://ik.imagekit.io/thiagge/products/store-no-bg.png",
          description: "Fictional store for development testing.",
          address: "123 Example Street",
        },
      });
  
      const products = await Promise.all(
        Array.from({ length: 10 }, (_, i) =>
          tx.product.create({
            data: {
              name: `MOCK Graduation Ticket ${i + 1}`,
              description:
                "Fictional sample listing for testing only — not a real ticket and not valid for entry.",
              mrp: 250,
              price: 200,
              images: ["https://ik.imagekit.io/thiagge/products/gradpass-no-bg.png"],
              category: "Main Ceremony",
              inStock: true,
              storeId: store.id,
            },
          }),
        ),
      );
  
      const address = await tx.address.create({
        data: {
          userId: user.id,
          name: user.name,
          email: user.email,
          street: "123 Example Street",
          city: "Example City",
          state: "CA",
          zip: "00000",
          country: "United States",
          phone: "000-000-0000",
        },
      });
  
      const order = await tx.order.create({
        data: {
          total: products[0].price,
          userId: user.id,
          storeId: store.id,
          addressId: address.id,
          isPaid: false,
          paymentMethod: "COD",
          isCouponUsed: false,
          coupon: {},
          orderItems: {
            create: [
              {
                productId: products[0].id,
                quantity: 1,
                price: products[0].price,
              },
            ],
          },
        },
      });
  
      const rating = await tx.rating.create({
        data: {
          rating: 5,
          review: "Mock review for development testing.",
          userId: user.id,
          productId: products[0].id,
          orderId: order.id,
        },
      });
  
      const coupon = await tx.coupon.create({
        data: {
          code: "MOCK10",
          description: "Mock coupon for development testing.",
          discount: 10,
          forNewUser: false,
          forMember: false,
          isPublic: true,
          expiresAt: new Date("2099-12-31T23:59:59.000Z"),
        },
      });
  
      const subscriber = await tx.subscriber.create({
        data: { email: "mock-subscriber@example.invalid" },
      });
  
      return {
        userId: user.id,
        storeId: store.id,
        productIds: products.map((product) => product.id),
        addressId: address.id,
        orderId: order.id,
        ratingId: rating.id,
        couponCode: coupon.code,
        subscriberId: subscriber.id,
      };
    });
  
    console.log("Seed complete:", result);
  }
  
  main()
    .catch((error) => {
      console.error("Seed failed:", error);
      process.exitCode = 1;
    })
    .finally(async () => {
      await prisma.$disconnect();
    });