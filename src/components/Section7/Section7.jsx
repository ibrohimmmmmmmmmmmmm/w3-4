import React from 'react'
import img from "../../assets/Vector 431 (Stroke).png"

export default function Section7() {
  return (
    <div className="rounded-[20px] 
                    p-6 sm:p-10 md:p-[80px] 
                    flex flex-col md:flex-row 
                    items-start md:items-center 
                    justify-between 
                    bg-[#CE7D63] 
                    gap-6 md:gap-0">

        <div className="max-w-[700px]">
          <p className="text-[24px] sm:text-[32px] md:text-[48px] leading-tight text-black font-semibold">
            Ready to Transform Your Digital Presence?
          </p>

          <p className="text-black mt-4 sm:mt-5 text-sm sm:text-base md:text-base leading-relaxed">
            Take the first step towards digital success with NexGen by your side. 
            Our team of experts is eager to craft tailored solutions that drive growth
            <br />
            for your business.
          </p>
        </div>

        <div className="pt-4 pb-4 pl-6 pr-6 sm:pt-[18px] sm:pb-[18px] sm:pl-[34px] sm:pr-[34px] 
                        bg-[#0F0F0F] text-white flex items-center gap-3 
                        rounded-[20px] w-fit hover:scale-105 transition duration-300">
            <p className="text-sm sm:text-base">Get in touch</p>
            <img src={img} alt="" className="w-4 sm:w-5" />
        </div>
    </div>
  )
}