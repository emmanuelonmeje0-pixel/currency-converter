import React from 'react'
import Navbar from '../components/Navbar'

export default function CurrencyConverterPage () {
    return (
        <div>
             <Navbar/>
                <h1 className='font-extrabold text-4xl text-center mt-2'>Welcome to  Currency Converter </h1>
                <div className='bg-gray-300 rounded-xl shadow-md rounded-lg p-10 max-w-200 w-full mx-full ml-70  '>
                    <h2 className='text-xl font-semibold text-center mb-7 '>
                        Currency Converter
                    </h2>


                <div className='flex mb-3 '>
                     
                            
                        <input placeholder='100' className='flex-1 border px-5 py-1  rounded-mr'/>

                        <select className=' border  px-5 py-2 rounded-mr mr-12  '>
                           
                              
                           
                           
                            <option className='-mr-10'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;USD</option>
                        </select>
                </div>
             
                 
                <div className='text-center text-gray-400 text-4xl'>&#8595;</div>
                     <div className='flex  mb-4'>
                        <input placeholder='~85.20' className='flex-1 border px-5 py-1 rounded-mr -mr-* ' />
                         <select className='border border-gray-300 rounded-mr px-5 py-2 mr-11 '>
                        <option>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;EUR</option>
                        </select>
                        </div>
                        <div>
                    <button className=' w-full bg-gray-200 py-2 rounded-md mt-5 px-5 '>Convert</button>
                    </div>
                    <p className='text-center text-sm text-gray-600'>
                        1 USD = 0.852 EUR
                    </p>
                     

      
                
                        
                    </div>
                
       </div>
       

    )
}
