import React from 'react'
import Web from '../Web/Web'

export default function Section1() {
  return (
    <>
      <div className='flex flex-col lg:flex-row items-center gap-6 mt-5 mb-5 rounded-2xl'>

        <div className='flex items-center w-full'>
          <div className='w-full bg-[#1A1A1A] rounded-2xl 
                          px-5 py-10 
                          md:px-10 md:py-14 
                          lg:px-20 lg:py-20'>

            <p className='text-[28px] md:text-[48px] lg:text-[78px] font-semibold leading-tight'>
              Our Comprehensive <br /> Digital Solutions
            </p>

            <p className='text-[13px] md:text-[16px] lg:text-[18px] text-[#676665] mt-4 leading-relaxed'>
              At NexGen, we believe in the transformative power of digital solutions.
              Our team of experts is dedicated to helping businesses like yours thrive
              in the fast-paced digital landscape.
            </p>

            <p className='mt-6 md:mt-8 lg:mt-10 
                          px-4 py-4 md:px-6 md:py-5 
                          rounded-[20px] bg-[#0F0F0F] 
                          text-[#676665] text-[12px] md:text-[16px] lg:text-[18px] 
                          text-center leading-relaxed'>
              Marketing * Website Design * Branding * Website Development * Mobile App Development
            </p>

          </div>
        </div>

        <div className='w-full lg:w-auto'>
          <Web />
        </div>
      </div>
    </>
  )
}