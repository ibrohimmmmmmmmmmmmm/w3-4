import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const data = [
  {
    title: "KLOTHINK",
    industry: "E-commerce",
    service: "Design & Development",
    solution:
      "Our team conducted a thorough analysis of their target audience and business objectives. We designed a modern and intuitive website with seamless navigation and a mobile-responsive layout. Additionally, we integrated an efficient checkout process and optimized the site for search engines.",
  },
  {
    title: "FITNESS TRACKER APP",
    industry: "Health & Fitness",
    service: "Mobile App Development",
    solution:
      "Leveraging our expertise in app development, we built an interactive mobile app with user-friendly features. The app allowed users to set personalized fitness goals, track their progress, and share achievements on social media platforms.",
  },
];

export default function SuccessStoriesSection() {
  const [activeTab, setActiveTab] = useState("SOLUTION");

  return (
    <section className="bg-[#0b0b0b] text-white p-4 md:p-8 rounded-xl border border-[#1f1f1f] mt-10">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 border border-[#1f1f1f] rounded-lg px-4 py-3 bg-[#111]">
        <h2 className="text-sm text-gray-300 tracking-wide">
          SUCCESS STORIES
        </h2>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>VIEW ALL</span>
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* CARDS */}
      <div className="flex flex-col gap-6">
        {data.map((item, i) => (
          <div
            key={i}
            className="border border-[#1f1f1f] rounded-xl p-4 md:p-6 grid md:grid-cols-2 gap-4"
          >
            {/* LEFT */}
            <div className="bg-[#121212] rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm text-gray-200 tracking-wide">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>VISIT WEBSITE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex gap-3 flex-wrap text-[10px] text-gray-400">
                  <span className="bg-[#1a1a1a] px-2 py-1 rounded-full">
                    Industry · {item.industry}
                  </span>
                  <span className="bg-[#1a1a1a] px-2 py-1 rounded-full">
                    Service Utilized · {item.service}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="bg-[#121212] rounded-xl p-5">
              <div className="flex gap-2 mb-4">
                {["CHALLENGE", "SOLUTION", "RESULTS"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-[10px] px-3 py-1 rounded-md border transition ${
                      activeTab === tab
                        ? "bg-[#c97c5d] text-black border-transparent"
                        : "bg-transparent text-gray-400 border-[#1f1f1f]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <h3 className="text-lg mb-2 tracking-wide">{activeTab}</h3>

              <p className="text-xs text-gray-400 leading-relaxed">
                {item.solution}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
