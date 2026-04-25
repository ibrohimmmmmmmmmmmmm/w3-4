import React from "react";
import img from "../../assets/Image - 2026-04-22T184226.187.png"
export default function Section5() {
  const data = [
    {
      text: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!",
      name: "Sarah Thompson",
      role: "CEO of BlueBloom",
    },
    {
      text: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!",
      name: "Wade Warren",
      role: "Art Director",
    },
    {
      text: "Their web design team created a stunning website that perfectly captured our brand's essence. The feedback from our customers has been overwhelmingly positive.",
      name: "Lisa Williams",
      role: "CEO of HealthTech",
    },
    {
      text: "Their responsive design ensures our website looks stunning on all devices, contributing to increased user engagement.",
      name: "Jennifer Lee",
      role: "COO of Foodie Haven",
    },
  ];

  return (
    <div className="w-full bg-[#0F0F0F] text-white px-4 sm:px-6 md:px-10 py-10">

      <div className="flex items-center justify-between bg-[#161616] p-4 sm:p-6 rounded-2xl border border-white/5 mb-8">
        <h2 className="text-lg sm:text-2xl font-bold tracking-wide">
          TESTIMONIALS
        </h2>

        <button className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 hover:text-white transition">
          <span className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20">
            ↗
          </span>
          ALL TESTIMONIALS
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {data.map((item, index) => (
          <div
            key={index}
            className="bg-[#151515] border border-white/5 rounded-2xl p-5 
                       flex flex-col justify-between 
                       shadow-[0_10px_40px_rgba(0,0,0,0.4)]
                       hover:border-white/10 transition"
          >

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide mb-3">
                Nexgen turned our business around!
              </h3>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                {item.text}
              </p>
            </div>

            <div className="flex items-center justify-between mt-6">

              <div className="flex items-center gap-3">
                    <img src={img} alt="" />
                <div>
                  <p className="text-xs sm:text-sm font-medium">
                    {item.name}
                  </p>
                  <p className="text-[10px] sm:text-xs text-gray-400">
                    {item.role}
                  </p>
                </div>
              </div>
              <div className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition">
                →
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}