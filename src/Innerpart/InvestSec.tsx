"use client";

import React, {useState } from "react";

export const InvestSec: React.FC = () => {

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
  const steps = [
    {
      id: 1,
      image: "img9.png",
      title: "Sign Up & Complete KYC",
      description:
        "Get started with a quick sign-up and KYC verification—simple and secure, ensuring you’re set to explore real estate opportunities right away."
    },
    {
      id: 2,
      image: "img9.png",
      title: "Choose where to invest",
      description:
        "Scroll through high-potential assets and pick an investment that aligns with your goals. With a minimum of just ₹2,000, you’re in the game to start building your real estate portfolio."
    },
    {
      id: 3,
      image: "img9.png",
      title: "Track growth and expand",
      description:
        "Relax as your personalized dashboard keeps tabs on your investment’s growth. As your wealth grows, invest to expand your portfolio—all at your pace."
    },
    {
      id: 4,
      image: "img9.png",
      title: "Sell anytime, hassle-Free",
      description:
        "Need liquidity? Sell your Digital SQFT with a click, giving you complete control and flexibility over your investments anytime you choose."
    }
  ]

const benefits = [
  {
    id: 1,
    image: "img10.png",
    title: "Your Money is 100% Safe with us",
    description:
      "We prioritize your peace of mind. Your money is safeguarded through meticulous due diligence from top law firms, secure escrow accounts, and cutting-edge blockchain technology."
  },
  {
    id: 2,
    image: "img10.png",
    title: "Unlock long-term growth, Invest for the long",
    description:
      "We carefully hand-pick properties with a track record of steady long-term returns. By embracing fractional ownership, you enable significant appreciation over time."
  },
  {
    id: 3,
    image: "img10.png",
    title: "No one else handles the nitty-gritty like we do",
    description:
      "Our team takes care of everything—property maintenance, rent collection, and SPV compliance—with unmatched expertise in the industry."
  },
  {
    id: 4,
    image: "img10.png",
    title: "Invest in real estate with just ₹2,000",
    description:
      "Take the leap into real estate with a low entry of just ₹2,000 through our seamless digital platform and growth-driven investment strategies."
  }
];


  return (
    <section className="py-20 w-full bg-black">
      <div className=" w-full px-4">
        {/* Steps Section */}
       <div className="flex items-center justify-center mb-16 relative">

<div className="text-5xl text-center font-bold bg-gradient-to-r from-[#ffffff] to-[#007928] mx-[470px] mb-12 bg-clip-text text-transparent">
    Start Investing In Just <br/>
    A Few Steps
  </div>

</div>

         <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center max-w-6xl mx-auto mb-7">
    {steps.map((step, index) => (
      <div key={step.id} className="flex flex-col items-center space-y-4 relative">
        {/* Step main icon circle */}
        <div className="w-24 h-24 bg-black border-2 border-green-500 rounded-full flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(0,255,0,0.4)]">
          <img src={step.image} alt={step.title} className="w-28 h-28 rounded-full object-cover" />
        </div>

       {/* Step number circle */}
<div className="w-10 h-10 bg-black border-2 border-dashed border-green-500 rounded-full flex items-center justify-center text-white font-bold relative z-10">
  {step.id}
</div>


        {/* Title */}
        <h3 className="text-white font-semibold text-lg">{step.title}</h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed max-w-[250px]">
          {step.description}
        </p>
      </div>
    ))}

    {/* Green dashed connector line */}
    <div className="absolute hidden lg:block top-[130px] left-0 right-0 border-t-2 border-dashed border-white z-0"></div>
  </div>

        <div className="py-20 relative">
  <div className="text-5xl text-center font-bold bg-gradient-to-r from-[#ffffff] to-[#007928] mx-[500px] mb-16 bg-clip-text text-transparent">
    Why Invest Through <br/>
    Share Sampatti ?
  </div>

      {/* Container with semi-circle background */}
      <div className="relative w-full max-w-6xl h-[600px] mx-auto flex items-center justify-center">
        {/* Semi-circle background */}
     <div
    className="absolute bottom-0 left-0 right-0 h-[560px] 
               bg-gradient-to-b from-green-800 via-transparent to-black 
               rounded-t-full border-t-[5px] border-green-500"
  />

        {/* Circle 1 - Bottom Left */}
        <img
          src={benefits[0].image}
          alt={benefits[0].title}
          onMouseEnter={() => setActiveIndex(benefits[0].id)}
          onMouseLeave={() => setActiveIndex(null)}
          className={`w-40 h-40 rounded-full absolute left-0 bottom-[200px] cursor-pointer transition-all duration-300
          ${
            activeIndex === benefits[0].id
              ? "scale-110 outline outline-[6px] outline-green-500"
              : "shadow-lg"
          }`}
        />

        {/* Circle 2 - Top Left */}
        <img
          src={benefits[1].image}
          alt={benefits[1].title}
          onMouseEnter={() => setActiveIndex(benefits[1].id)}
          onMouseLeave={() => setActiveIndex(null)}
          className={`w-40 h-40 rounded-full absolute left-[280px] top-0 cursor-pointer transition-all duration-300
          ${
            activeIndex === benefits[1].id
              ? "scale-110 outline outline-[6px] outline-green-500"
              : "shadow-lg"
          }`}
        />

        {/* Circle 3 - Top Right */}
        <img
          src={benefits[2].image}
          alt={benefits[2].title}
          onMouseEnter={() => setActiveIndex(benefits[2].id)}
          onMouseLeave={() => setActiveIndex(null)}
          className={`w-40 h-40 rounded-full absolute right-[280px] top-0 cursor-pointer transition-all duration-300
          ${
            activeIndex === benefits[2].id
              ? "scale-110 outline outline-[6px] outline-green-500"
              : "shadow-lg"
          }`}
        />

        {/* Circle 4 - Bottom Right */}
        <img
          src={benefits[3].image}
          alt={benefits[3].title}
          onMouseEnter={() => setActiveIndex(benefits[3].id)}
          onMouseLeave={() => setActiveIndex(null)}
          className={`w-40 h-40 rounded-full absolute right-0 bottom-[200px] cursor-pointer transition-all duration-300
          ${
            activeIndex === benefits[3].id
              ? "scale-110 outline outline-[6px] outline-green-500"
              : "shadow-lg"
          }`}
        />

        {/* Center text block */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 text-center w-[600px]">
          <h3 className="text-3xl font-extrabold text-white mb-4 transition-all duration-300">
            {activeIndex
              ? benefits.find((b) => b.id === activeIndex)?.title
              : "Hover a circle to explore benefits"}
          </h3>
          <p className="text-white text-base leading-relaxed transition-all duration-300">
            {activeIndex
              ? benefits.find((b) => b.id === activeIndex)?.description
              : "Move your mouse over any circle to learn why Share Sampatti is the best choice."}
          </p>

        </div>
      </div>
    </div>
      </div>

    </section>
  );
};