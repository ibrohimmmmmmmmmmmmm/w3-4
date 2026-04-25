import React from 'react'
import img from "../../assets/Button (3).png"
export default function Social(props) {
  return (
    <div className = "w-[364px] p-10 rounded-[14px] bg-[#1A1A1A] text-white">
        <div className = "flex items-center justify-between mb-15">
          <img src={props.img} alt="" />
          <img src={img} alt="" />
        </div>
        <p>{props.name}</p>
        <p className = "mt-5 mb-5">{props.desc}</p>
    </div>
  )
}
