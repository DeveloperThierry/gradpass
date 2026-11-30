'use client'
import React, { useState } from 'react'
import Title from './Title'
import { useAuth, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'

const Newsletter = () => {
    // const {user} = useUser()
    // const {getToken} = useAuth()
    const router = useRouter()
    const [email, setEmail] = useState("")
    const handleSubmit = async () => {
        try {
            const {data} = await axios.post('api/subscribe', {email:email})
            toast.success(data.message)
        } catch (error) {
            toast.error(error?.response?.data?.error || error.message);
        }
        setEmail("")
    }

    
    return (
        <div className='flex flex-col items-center mx-4 my-36'>
            <Title title="Newsletter Coming Soon, Get Early Access! " description="Subscribe to get exclusive deals, new arrivals, and insider updates delivered straight to your inbox every week." visibleButton={false} />
            <div className='flex bg-slate-100 text-sm p-1 rounded-full w-full max-w-xl my-10 border-2 border-white ring ring-slate-200'>
                <input  value={email} onChange={(e) => setEmail(e.target.value)} className='flex-1 pl-5 outline-none' type="text" placeholder='Enter your email address' />
                <button className='font-medium bg-purple-500 text-white px-7 py-3 rounded-full hover:scale-103 active:scale-95 transition' onClick={handleSubmit}>Get Updates</button>
            </div>
        </div>
    )
}

export default Newsletter