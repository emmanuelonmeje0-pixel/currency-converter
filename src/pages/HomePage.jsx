import React from 'react'
import Navbar from '../components/Navbar'
import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { FaFlagUsa, FaFlag }  from 'react-icons/fa';
import ReactCountryFlag from "react-country-flag";


export default function UserList() {
    return (
        <div>
           <Navbar/>
           <div>
             
          
                 <div className='border border-gray-200'></div>
                 <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-gray-500 '></div>
            
                 <div>
                
                    <h1 className='text-3xl font-bold mb-4 mt-20 ml-16 text-blue-950'>
                        Welcome to Currencies Converter
                    </h1>
                       <p className='text-gray-600 mb-6 ml-17'>
                          Convert currencies quickly and easily<br></br>
                         with our simple converter tool.
                        </p>

                    <ul className='space-y-3 text-gray-600 ml-17'>
                        <li>&#x1F501;<b className='font-extrabold'>Real-Time Rates</b><br></br><div className='ml-5'> Get the latest exchange rates instantly </div></li>
                        <li>&#127760;<b className='font-extrabold'>Multiple Currencies</b><br></br><div className='ml-5'>Supports all major currencies</div></li>
                         <li>&#x26A1;<b className='font-extrabold'>Fast & Easy</b><br></br><div className='ml-5'> Simple and quick to use </div></li>
                    </ul>

                    <div>
                        <img
                        src='conveterimg.png'
                        className='ml-170 -mt-80'
                        />
                    </div>
                {/* <div className='bg-white rounded-xl shadow-md rounded-lg p-6 max-w-sm w-full mx-auto mr-75 -mt-80'>
                    <h2 className='text-xl font-semibold text-center mb-4 '>
                        Currency Converter
                    </h2>

                <div className='flex mb-3 '>
                     
                            
                        <input placeholder='100' className='flex-1 border px-2 py-1  rounded-mr'/>

                        <select className=' border  px-2 py-2 rounded-mr mr-12  '>
                           
                              
                           
                           
                            <option className='-mr-10'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;USD</option>
                        </select>
                </div>
                <div className='ml-55 -mt-11'>
                 <ReactCountryFlag  countryCode="US" svg style={{ width: "25px", height: "25px" }} />
                 </div>
                <div className='text-center text-gray-400 text-4xl'>&#8595;</div>
                     <div className='flex  mb-4'>
                        <input placeholder='~85.20' className='flex-1 border px-2 py-1 rounded-mr -mr-0 ' />
                         <select className='border border-gray-300 rounded-mr px-2 py-2 mr-46'>
                        <option>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;EUR</option>
                        </select>
                        
                    </div>
                
                         <div className='ml-55 -mt-12'>
                            <ReactCountryFlag countryCode='EU' svg style={{ width: "25px", height: "25px"}} />
                         </div>
                   
                <div>
                    <button className=' w-full bg-gray-200 py-2 rounded-md mt-5 '>Convert</button>
                    </div>
                    <p className='text-center text-sm text-gray-600'>
                        1 USD = 0.852 EUR
                    </p>
                     

      
                </div> */}
                
            </div>

        </div>
    </div>
    
    )
       
}