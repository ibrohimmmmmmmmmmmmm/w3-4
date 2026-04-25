import React from 'react'
import img from "../../assets/Button (3).png"

export default function Service(props) {
  return (
    <div className="w-full max-w-[700px] mx-auto p-5 sm:p-8 md:p-10 
                    bg-gradient-to-br from-[#1A1A1A] to-[#111111] 
                    rounded-[24px] mt-5 shadow-[0_10px_40px_rgba(0,0,0,0.6)] 
                    border border-white/5 hover:border-white/10 
                    transition-all duration-300">

      <div className="flex items-center justify-between mb-6 sm:mb-8 md:mb-10">
        <img 
          src={props.img} 
          alt="" 
          className="w-[105px] sm:w-[105px] md:w-[105px] object-contain"
        />

        <div className="flex items-center gap-3">
          <img 
            src={img} 
            alt="" 
            className="w-[28px] sm:w-[34px] md:w-[40px] hover:scale-110 transition object-contain"
          />
        </div>
      </div>

      <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed tracking-wide">
        {props.desc}
      </p>

      <p className="flex items-center justify-end 
                    text-[18px] sm:text-[22px] md:text-[28px] 
                    font-semibold text-white mt-6 
                    bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Starts From $1,500
      </p>
    </div>
  )
}