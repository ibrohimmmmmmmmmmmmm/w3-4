import React from 'react'
import Social from '../Social/Social'

import img1 from "../../assets/Icon Container (1).png"
import img2 from "../../assets/Icon Container (2).png"
import img3 from "../../assets/Icon Container (3).png"
import img4 from "../../assets/Icon Container (4).png"
import img5 from "../../assets/Button (3).png"

export default function Footer() {
  return (
    <div className="
      flex flex-col lg:flex-row 
      items-center lg:items-start 
      gap-5 mt-10 mb-10
    ">

        <div className="
          w-full lg:w-[748px] 
          flex flex-wrap gap-5
          justify-center lg:justify-start
        ">
          <Social img={img1} name="INSTAGRAM" desc="Share visually appealing snippets of our latest web projects." />
          <Social img={img2} name="TWITTER" desc="Tweet about interesting coding challenges you've overcome." />
          <Social img={img3} name="DRIBBLE" desc="Showcase design elements of our web projects." />
          <Social img={img4} name="BEHANCE" desc="Create detailed presentations for our projects." />
        </div>

        <div className="w-full lg:w-auto">

            <div className="
              w-full lg:w-[690px] 
              flex flex-wrap lg:flex-nowrap 
              justify-between 
              bg-[#1A1A1A] 
              rounded-2xl 
              text-[#81807E] 
              p-6 lg:p-[60px]
              gap-6
            ">
                <div>
                  <p className="text-white font-bold mb-5 lg:mb-7">Home</p>
                  <p className="mb-3 lg:mb-7">Why us</p>
                  <p className="mb-3 lg:mb-7">About Us </p>
                  <p className="mb-3 lg:mb-7">Testimonials</p>
                  <p>FAQ’s</p>
                </div>

                <div>
                  <p className="text-white font-bold mb-5 lg:mb-7">Services</p>
                  <p className="mb-3 lg:mb-7">Web Development</p>
                  <p className="mb-3 lg:mb-7">App Development </p>
                  <p className="mb-3 lg:mb-7">Web Design</p>
                  <p>Digital Marketing</p>
                </div>

                <div>
                  <p className="text-white font-bold mb-5 lg:mb-7">Projects</p>
                  <p className="mb-3 lg:mb-7">Klothink</p>
                  <p className="mb-3 lg:mb-7">Zenith</p>
                  <p className="mb-3 lg:mb-7">Novus</p>
                  <p>Apex</p>
                </div>

                <div>
                  <p className="text-white font-bold mb-5 lg:mb-7">Blog</p>
                  <p className="mb-3 lg:mb-7">Blogs</p>
                  <p className="mb-3 lg:mb-7">Business</p>
                  <p className="mb-3 lg:mb-7">Design</p>
                  <p>Development</p>
                </div>
            </div> 

            <div className="
              w-full lg:w-[690px] 
              p-6 lg:p-[45px] 
              flex flex-col sm:flex-row 
              gap-5 items-start sm:items-center 
              bg-[#1A1A1A] 
              rounded-[16px] mt-5 mb-5
            ">
                <div>
                  <p className="text-[16px] lg:text-[18px] text-[#676665]">Newsletter</p>
                  <p className="text-[22px] lg:text-[30px]">Subscribe To our </p>
                </div>

                <input 
                  className="w-full sm:w-fit bg-transparent border border-white/10 px-3 py-2 rounded-lg text-white"
                  type="text" 
                  placeholder="Enter your email" 
                />

                <img className="w-[42px] h-[42px]" src={img5} alt="" />
            </div>
            <div className="
              w-full lg:w-[690px] 
              p-6 lg:p-[40px]  
              flex flex-col sm:flex-row 
              justify-between items-center 
              bg-[#1A1A1A] 
              rounded-[16px] mt-5 mb-5
              text-center sm:text-left
            ">
               <p>© 2024 NextGen. All rights reserved.</p>
               <p>Terms & Conditions <span> Privacy Policy</span></p>
            </div>

        </div>     
    </div>
  )
}