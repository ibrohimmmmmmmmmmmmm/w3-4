import React from "react";
import { Button } from "@mui/material";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "WEB DESIGN",
    desc: "Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting.",
    price: "$1,500",
  },
  {
    title: "MOBILE APP DEVELOPMENT",
    desc: "With our Mobile App Development service, we harness the power of mobile technology to create cutting-edge applications.",
    price: "$2,500",
  },
  {
    title: "WEB DEVELOPMENT",
    desc: "Our Web Development service is focused on turning your website into a powerful digital asset.",
    price: "$1,800",
  },
  {
    title: "DIGITAL MARKETING",
    desc: "In the digital age, marketing is a critical aspect of your business's success.",
    price: "$1,200",
  },
];

const projectImages = [
  [
    "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80",
  ],
  [
    "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
  ],
  [
    "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  ],
  [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
  ],
];

export default function Section2() {
  return (
    <section className="bg-[#0b0b0b] text-white p-4 md:p-8 rounded-xl border border-[#1f1f1f]">
      <div className="mb-6 border border-[#1f1f1f] rounded-lg px-4 py-3 bg-[#111]">
        <h2 className="text-sm tracking-wide text-gray-300">OUR SERVICES</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {services.map((s, i) => (
          <React.Fragment key={i}>
            <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-medium tracking-wide text-gray-200">
                    {s.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>BOOK A CALL</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed mb-6">
                  {s.desc}
                </p>
              </div>

              <p className="text-xs text-gray-400 text-right">
                STARTS FROM <span className="text-white">{s.price}</span>
              </p>
            </div>

            <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs text-gray-300 tracking-wide">
                  {s.title} PROJECTS
                </h3>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>VIEW ALL</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {projectImages[i].map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img
                      src={img}
                      className="rounded-lg h-28 w-full object-cover"
                    />

                    <div className="absolute bottom-2 left-2 flex items-center gap-1 text-[10px] bg-black/70 px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition">
                      <ArrowUpRight className="w-3 h-3" />
                      OPEN PROJECT
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
