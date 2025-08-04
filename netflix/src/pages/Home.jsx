import React from 'react'
import HeroSection from '../components/HeroSection'
import { faqData } from '../Data/faqData'
import Faq from '../components/Faq'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div>
      <HeroSection/>

      <div className="">
        <h2 className='text-white text-center lg:text-5xl md:text-5xl text-3xl font-bold
        py-10'
        > Frequently Asked <br className='lg:hidden md:hidden sm:hidden'></br>Questions</h2>

        <div className='mb-10'>
               {faqData.map((item,index) => {
                    const{title,desc} = item
                    return(
                        <Faq
                        key={index}
                        title={title}
                        desc={desc}
                        />
                    )
                })} 
        </div>

        <div className="">
            <p className='text-white text-center lg:text-xl md:text-xl text:lg mb-5'>Ready to watch? Enter your email to create or restart your membership.</p>

                        <div className="flex justify-center items-center space-x-2">
                            <input type='text'
                                className='bg-[#1d1e1e] text-white text-lg
                            py-3 px-3 lg:w-96 md:w-96 rounded-md 
                            opacity-80 border border-gray-300 
                            hover:ring-1 hover:ring-gray-50 outline-none '
                                placeholder='Email Address' />
                            <button type='button'
                                className='bg-[#e50815] flex gap-2 items-center py-3 px-5 rounded-lg'>
                                <p className='text-white font-bold text-lg text-xl'>Get Started</p>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white ">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                </svg>
                            </button>

                        </div>
        </div>

        <div className='hr_line'/>


      </div>

      <Footer/>
    </div>
  )
}


