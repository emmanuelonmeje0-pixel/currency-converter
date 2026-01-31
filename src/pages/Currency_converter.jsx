import {useEffect, useState} from 'react'
import Navbar from '../components/Navbar'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { CheckIcon } from '@heroicons/react/20/solid'

const rates = {
    USD: 1,
    NGN: 1500,
    EUR: 0.92
}
// bodmas
//const convertCurrency = amount entered / from curr rate * to curr rate 
// (amount / 1) * 0.92

const convertCurrency = (amount, curr1, curr2) => {
    const fromCurrRate = rates[curr1] //1
    const toCurrRate = rates[curr2]
    const result = (amount / fromCurrRate) * toCurrRate
    return result.toFixed(2)
}

const currencies = [
    {id: 1, item: 'USD', flag: '🇺🇸'}, 
    {id: 2, item: 'EUR', flag: '🇪🇺'}, 
    {id: 3, item: 'NGN', flag: '🇳🇬'}
]

export default function CurrencyConverterPage () {
    const [sel1, setSel1] = useState(currencies[0].item) //sel1 = getter, setSel1 = setter
    const [inp1, setInpt1] = useState('')
    const [sel2, setSel2] = useState('EUR')
    const [inp2, setInpt2] = useState('')

    const [inputFocus, setInputFocus] = useState('')

    const selectedCurrency1 = currencies.find(c => c.item === sel1)
    
    useEffect(() => {
    
        const calc = () => {
            if(inputFocus === 'input1') {
                const result = convertCurrency(Number(inp1), sel1, sel2) //sel1 = fromCurrRate, sel2 = toCurrRate
                const res = inp1 === "" ? "" : result.toString() // use this clear inp2 if inp1 is empty
                setInpt2(res)
            } else if (inputFocus === 'input2') {
                const result = convertCurrency(Number(inp2), sel2, sel1) //sel2 = fromCurrRate, sel1 = toCurrRate
                const res = inp2 === "" ? "" : result.toString() // use this clear inp1 if inp2 is empty
                setInpt1(res)
            }
        }

        calc()
        
    },[inp1, sel1, sel2, inp2, inputFocus]);
    
    return (
        <div className='bg-gray-100 h-screen w-screen'>
            <Navbar/>
            <div className='flex items-center flex-col justify-center mt-16'>
                <div className='bg-white w-[50%] shadow-md p-10 flex justify-center items-center flex-col'>
                    <h2 className='text-xl font-semibold text-center mb-7 '>
                        Currency Converter
                    </h2>

                    <div className='flex w-full'>  
                        <input 
                            placeholder='100' 
                            className='flex-1 border-2 px-5 py-1 h-12 border-gray-400'
                            onChange={(e)=>setInpt1(e.target.value)}
                            onFocus={()=>setInputFocus('input1')}
                            value={inp1}
                            type='text'
                        />

                        <Listbox value={sel1} onChange={setSel1} className='border-r-2 border-t-2 border-b-2 border-gray-400'>
                            <div className="relative">
                                <ListboxButton className="w-full cursor-default
                                    pr-2 pl-3 text-left text-gray-900 
                                    focus-visible:outline-2 h-full
                                    sm:text-sm/6 flex justify-center items-center"
                                >
                                    <span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
                                        <span className='text-2xl'>{selectedCurrency1.flag}</span>
                                        <span className="block truncate">{selectedCurrency1.item}</span>
                                    </span>
                                    <ChevronDownIcon
                                        aria-hidden="true"
                                        className="col-start-1 row-start-1 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                                    />
                                </ListboxButton>

                                <ListboxOptions
                                    transition
                                    className="absolute z-10 mt-1 max-h-56 w-30 overflow-auto rounded-md bg-white py-1 
                                    text-base shadow-lg outline-1 outline-black/5 data-leave:transition data-leave:duration-100 
                                    data-leave:ease-in data-closed:data-leave:opacity-0 sm:text-sm"
                                >
                                    {currencies.map((v) => (
                                        <ListboxOption
                                            key={v.id}
                                            value={v.item}
                                            className="group relative cursor-default py-2 pr-9 pl-3 text-gray-900 select-none 
                                            data-focus:bg-gray-600 data-focus:text-white data-focus:outline-hidden"
                                        >
                                            <div className="flex items-center">
                                                <span className='text-2xl'>{v.flag}</span>
                                                <span className="ml-3 block truncate font-normal group-data-selected:font-semibold">{v.item}</span>
                                            </div>

                                            <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-600 
                                                group-not-data-selected:hidden group-data-focus:text-white"
                                            >
                                                <CheckIcon aria-hidden="true" className="size-5" />
                                            </span>
                                        </ListboxOption>
                                    ))}
                                </ListboxOptions>
                            </div>
                        </Listbox>
                    </div>

                    <ChevronDownIcon className="size-20 text-center fill-gray-600 my-8" />

                    <div className='flex  mb-4 w-full'>
                        <input placeholder='~85.20' className='flex-1 border px-5 py-1 rounded-mr -mr-* ' 
                            onChange={(e)=>setInpt2(e.target.value)}
                            value={inp2}
                            type='text'
                            onFocus={()=>setInputFocus('input2')}
                        />
                        <select 
                            className='border border-gray-300 rounded-mr px-5 py-2 mr-11 '
                            onChange={(e)=>setSel2(e.target.value)}
                            value={sel2}
                        >
                            {currencies.map((v)=>
                                <option key={v.id} className='-mr-10' value={v.item}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{v.item}</option>
                            )}
                        </select>
                    </div>

                </div> 
            </div>
       </div>
       

    )
}
