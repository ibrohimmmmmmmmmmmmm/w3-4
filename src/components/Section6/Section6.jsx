import React, { useState } from "react";

export default function Section6() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "How long does it take to complete a web development project?",
      a: "The timeline varies depending on the project's complexity and requirements. Our team strives to deliver projects on time while maintaining the highest quality standards.",
    },
    {
      q: "Can you handle large-scale mobile app development projects?",
      a: "Yes, we specialize in scalable mobile applications built for performance, security, and long-term growth.",
    },
    {
      q: "Can you integrate third-party APIs into our mobile app?",
      a: "Absolutely. We integrate payment systems, analytics, CRM tools, and custom APIs seamlessly.",
    },
    {
      q: "How do you ensure cross-platform compatibility for mobile apps?",
      a: "We use modern frameworks and rigorous testing across devices to ensure consistent performance.",
    },
    {
      q: "What is your approach to user experience (UX) design?",
      a: "We focus on user behavior, simplicity, and conversion-driven design backed by research and prototyping.",
    },
  ];

  return (
    <div className="w-full bg-[#0F0F0F] text-white px-4 sm:px-6 md:px-10 py-10">

      <div className="flex items-center justify-between bg-[#161616] p-4 sm:p-6 rounded-2xl border border-white/5 mb-8">
        <h1 className="text-lg sm:text-2xl font-bold tracking-wide">
          FREQUENTLY ASKED QUESTIONS
        </h1>

        <button className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 hover:text-white transition">
          <span className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20">
            ↗
          </span>
          VIEW ALL
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="flex flex-col gap-4">

          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-[#151515] border border-white/5 rounded-2xl p-5 
                         transition-all duration-300 hover:border-white/10"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? -1 : index)
                }
                className="w-full flex items-center justify-between gap-4"
              >
                <p className="text-sm sm:text-base text-left font-medium">
                  {item.q}
                </p>

                <span
                  className={`w-8 h-8 flex items-center justify-center rounded-full border border-white/10 
                  transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-50 mt-4 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#151515] border border-white/5 rounded-2xl p-5 sm:p-6 md:p-8">

          <h2 className="text-lg sm:text-xl font-semibold mb-6">
            ASK YOUR QUESTION
          </h2>

          <div className="flex flex-col gap-4">

            <input
              placeholder="Enter your name"
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-white/30 transition"
            />

            <input
              placeholder="Enter your email"
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-white/30 transition"
            />

            <textarea
              placeholder="Enter your Question Here ..... "
              rows={5}
              className="w-full bg-[#0F0F0F] border border-white/10 rounded-xl p-3 text-sm outline-none focus:border-white/30 transition resize-none"
            />

            <button className="w-full mt-2 py-3 rounded-xl bg-[#D97B5F] hover:bg-[#e58a6d] transition text-sm font-medium">
              SEND YOUR MESSAGE
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}