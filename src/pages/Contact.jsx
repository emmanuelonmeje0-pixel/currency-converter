import React from 'react'
import Navbar from '../components/Navbar'
import { MdEmail }  from 'react-icons/md';
import { FaPhoneAlt }  from 'react-icons/fa';


export default function ContactPage() {

    return (
        <div>
                 <Navbar/>
                      <br></br>  <h1 className='text-4xl ml-10 font-bold text-blue-950 mt-3'>Contact Us</h1>
                        <p className='text-2xl ml-7 mt-5 text-gray-800'>Get in touch with us</p>
            <div className='ml-86 mt-10'>
                <input placeholder='Your Name' className='flex-1 border px-5 py-1  rounded-mr  ml-20'/><br></br>
                <input placeholder='Your Email' className='flex-1 border px-5 py-1  rounded-mr mt-1  ml-20'/><br></br>
                <input placeholder='Your Massage' className='flex-1 border px-5 py-1  rounded-mr mt-1 ml-20'/><br></br>
                <button className='  bg-gray-200 py-1  mt-2 px-15 ml-20  '>Send Message</button>
            </div>
            <div className=' text-sm ml-220 -mt-65'>
                    <h1 className='text-4xl ml-10 font-bold text-blue-950 mt-3'>Contact Us</h1> 
                    <p className='gap-2 flex items-center mt-5'>
                       <MdEmail className='text-gray-500 text-lg'/>
                       Email: emmanuelonmeje0@gmail.com
                        </p>
                    <p className='flex items-center gap-2 mt-2'>
                        <FaPhoneAlt className='text-gray-500 text-lg'/>
                        Phone: +234 7067 5346 70
                    </p>
            </div>
        </div>
        

        
    )
}