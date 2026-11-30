import prisma from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";


// Add new subscriber
export async function POST(request){
        try {
            // const {userId} = getAuth(request)
            const {email} = await request.json()
            // if(!userId) {
            //     return NextResponse.json({error:'Unauthorized'}, {status:401})
            // }
            const subscribed = await prisma.subscriber.findUnique({where:{email}})

            if(subscribed){
                return NextResponse.json({error:"email already subscribed"}, {status:400})
            }

            const response = await prisma.subscriber.create({data:{email}})

            return NextResponse.json({message:"Successfully added to newsletter", response})
        } catch(error) {
            console.error(error)
            return NextResponse.json({error:error.code || error.message}, {status:400})
        }
}
