"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star,Minus, Plus} from 'lucide-react';
import React, { useRef, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

import './Hcomponents.css'

// Hero Section Component
export const HeroSection: React.FC = () => (
  <section className="relative min-h-screen bg-black overflow-hidden">
    {/* Green glow effects */}
    <div className="absolute top-0 left-0 w-full h-full">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-400/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
        <div className="absolute inset-0 bg-gradient-radial from-green-500/5 via-transparent to-transparent"></div>
      </div>
    </div>
     
    {/* Background image */}
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `url('bgTop.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    ></div>

    {/* Content */}
    <div className="container mx-auto px-4 pt-20 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
        {/* Text Section */}
        <div className="space-y-6 pt-16 lg:pt-0 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-relaxed">
            Build Your Wealth Through
            <br />
            <span className="text-green-400">Digital Real Estate</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Buy and sell properties 1 SQFT at a time!
            <br />
            <span className="text-white font-semibold">72,500 Investors</span>
          </p>

          <div>
            <button className="bg-green-500 text-white px-6 sm:px-8 py-2 rounded-lg text-lg font-semibold hover:bg-green-400 transition-all transform hover:scale-105 shadow-lg shadow-green-500/25">
              Get Started
            </button>
          </div>
        </div>

        {/* Video Section */}
        <div className="relative flex justify-center items-center mt-10 lg:mt-0 mix-blend-lighten opacity-30">
          <div className="relative z-20 w-full max-w-[420px] sm:max-w-[480px] lg:max-w-none mix-blend-lighten opacity-100">
            <video
  src="cHome.mp4"
  className="w-full rounded-2xl rotate-[4.32deg] mix-blend-lighten opacity-100"
  style={{ backgroundColor: "transparent" }}
  autoPlay
  muted
  loop
  playsInline
/>

          </div>

          {/* Additional glow effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/5 to-transparent rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>

    {/* Bottom gradient fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
  </section>
);

// Featured Properties Component
export const FeaturedProperties: React.FC = () => {
  const properties = [
    { id: 1, image: "img9.png", title: "Luxury Apartments", location: "Mumbai", price: "₹2.5 Cr" },
    { id: 2, image: "img9.png", title: "Commercial Complex", location: "Delhi", price: "₹5.2 Cr" },
    { id: 3, image: "img9.png", title: "Villa Project", location: "Bangalore", price: "₹1.8 Cr" },
    { id: 4, image: "img9.png", title: "Office Spaces", location: "Pune", price: "₹3.1 Cr" },
    { id: 5, image: "img9.png", title: "Chandigarh Property", location: "Chandigarh", price: "₹4.0 Cr" },
    { id: 6, image: "img9.png", title: "Himachal Property", location: "Himachal", price: "₹3.5 Cr" },
    { id: 7, image: "img9.png", title: "Mohali Property", location: "Mohali", price: "₹2.2 Cr" },
  ];

  const [showAll, setShowAll] = useState(false);
  const visibleProperties = showAll ? properties : properties.slice(0, 4);

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12 gap-6">
          <h2 className="text-3xl font-bold text-white">Featured Property</h2>
          
          <div className="text-white text-sm font-normal font-['Arial'] max-w-md">
            Lorem Ipsum is simply dummy text of the printing <br />
            and typesetting industry. Lorem Ipsum has been <br />
            the industry's standard dummy text ever since the
          </div>

          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-green-500 text-white px-6 py-2 rounded-2xl font-semibold hover:bg-green-400 transition-colors self-start lg:self-auto"
          >
            {showAll ? "Show Less" : "View All Properties"}
          </button>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProperties.map((property) => (
            <div
              key={property.id}
              className="relative w-full h-96 rounded-3xl overflow-hidden"
            >
              {/* Image */}
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-72 object-cover rounded-3xl"
              />

              {/* White Label on top */}
              <div className="absolute top-4 left-4 bg-white rounded-[10px] shadow-md px-3.5 py-[5px]">
                <div className="text-black text-xs font-bold font-['Arial']">
                  {property.title}
                </div>
              </div>

              {/* Button Group */}
              <div className="absolute bottom-0 left-0 w-full h-16 bg-green-400 rounded-3xl border">
                <div className="absolute left-2 top-2 right-2 h-12 bg-neutral-950 rounded-3xl border flex items-center justify-center">
                  <span className="text-white text-base font-bold font-['Arial']">
                    View Property Details
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};



export const DigitalSQFT: React.FC = () => {
  const listings = [
    { id: 1, image: "img10.png", title: "Himachal Holiday Homes Investment Opportunity" },
    { id: 2, image: "img10.png", title: "Goa Holiday Homes Investment Opportunity" },
    { id: 3, image: "img10.png", title: "Kerala Holiday Home Investment Opportunity" },
    { id: 4, image: "img10.png", title: "Mumbai Suburban Housing Investment Opportunity" },
    { id: 1, image: "img10.png", title: "Himachal Holiday Homes Investment Opportunity" },
    { id: 2, image: "img10.png", title: "Goa Holiday Homes Investment Opportunity" },
    { id: 3, image: "img10.png", title: "Kerala Holiday Home Investment Opportunity" },
    { id: 4, image: "img10.png", title: "Mumbai Suburban Housing Investment Opportunity" },
  ];

  const [quantity, setQuantity] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? listings.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === listings.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="p-8">
      {/* Outer Glow Wrapper */}
      <div className="p-[2px] rounded-[30px] bg-gradient-to-b from-[#00BA00] via-[#000200] to-[#00BA00]">
        <div className="bg-black rounded-[28px] p-10 text-center">
          {/* Header */}
          <h2 className="text-4xl font-extrabold text-white mb-8">
            Buy & Sell Digital SQFT with Verified Users
          </h2>

          {/* Carousel */}
          <div className="flex items-center gap-6 mb-12">
            <button
              onClick={prevSlide}
              className="p-3 bg-white rounded-full text-black hover:bg-green-500 hover:text-white transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 280}px)` }}
              >
                {listings.map((listing) => (
                  <div
                    key={listing.id}
                    className="min-w-[280px] flex items-center rounded-2xl px-4 py-3 bg-gradient-to-b from-neutral-900 to-black border border-green-900 mx-3"
                  >
                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="w-20 h-20 rounded-lg mr-4"
                    />
                    <p className="text-white text-sm font-semibold leading-snug text-left">
                      {listing.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={nextSlide}
              className="p-3 bg-white rounded-full text-black hover:bg-green-500 hover:text-white transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Subheading */}
          <h3 className="text-2xl font-extrabold text-white mb-12">
            Dholera Suburban Housing Investment Opportunity
          </h3>

          {/* Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
  {/* Left Card */}
  <div className="p-[2px] rounded-[30px] bg-gradient-to-b from-[#00BA00] via-black to-[#00BA00]">
    <div className="bg-black rounded-[28px] p-6">
      <h4 className="text-lg md:text-xl font-bold text-white mb-6">
        Total Amount Payable
      </h4>

      {/* Payable Amount */}
      <div className="border border-white/50 rounded-xl py-4 px-6 text-2xl md:text-3xl font-black text-white mb-8">
        ₹ 27,323.66
      </div>

      {/* Bulk Discount */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-white font-semibold text-sm md:text-base">
          Bulk Discount
        </span>
        <span className="text-gray-400 text-xs md:text-sm">Minimum 8 SQFT</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden flex mb-8">
        <div className="bg-green-500 w-[80%]"></div>
        <div className="bg-orange-500 w-[15%]"></div>
        <div className="bg-cyan-500 w-[5%]"></div>
      </div>

      {/* Breakdown */}
      <div className="space-y-4">
        <div className="flex justify-between text-white text-sm">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            Trade Value
          </span>
          <span>₹ 26,142.23</span>
        </div>
        <div className="flex justify-between text-white text-sm">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
            Volatility Margin
          </span>
          <span>+ ₹ 784.27</span>
        </div>
        <div className="flex justify-between text-white text-sm">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyan-500"></span>
            Fees & Other Levies
          </span>
          <span>+ ₹ 397.17</span>
        </div>
      </div>
    </div>
  </div>

  {/* Right Card */}
  <div className="p-[2px] rounded-[30px] bg-gradient-to-b from-[#00BA00] via-black to-[#00BA00]">
    <div className="bg-black rounded-[28px] p-6">
      <h4 className="text-lg md:text-xl font-bold text-white mb-6">
        SQFT Quantity
      </h4>

      {/* Quantity Selector */}
      <div className="flex justify-center items-center gap-8 mb-10">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-green-500 bg-zinc-900 text-green-400 hover:bg-green-500 hover:text-black transition"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="text-white text-3xl font-extrabold">{quantity}</span>
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-green-500 bg-zinc-900 text-green-400 hover:bg-green-500 hover:text-black transition"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Price Options */}
      <div className="space-y-10">
        {/* Market Price */}
        <div>
          <label className="flex items-center gap-3 mb-3 cursor-pointer">
            <span className="w-4 h-4 rounded-full border-2 border-green-500 bg-green-500"></span>
            <span className="text-white font-semibold">Market Price</span>
          </label>
          <div className="flex justify-between items-center border-t border-white/20 pt-3">
            <span className="text-white font-bold text-lg">₹ 26,142.23</span>
            <span className="text-gray-400 text-sm">/sqft</span>
          </div>
        </div>

        {/* Limit Price */}
        <div>
          <label className="flex items-center gap-3 mb-3 cursor-pointer">
            <span className="w-4 h-4 rounded-full border-2 border-green-500"></span>
            <span className="text-white font-semibold">Limit Price</span>
          </label>
          <div className="flex justify-between items-center border-t border-white/20 pt-3">
            <span className="text-white font-bold text-lg">₹ 26,167.23</span>
            <span className="text-gray-400 text-sm">/sqft</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

        </div>
      </div>  
    </section>
  );
};

// Wealth Building Classes Component
export const WealthBuildingClasses: React.FC = () => {
  const classes = [
    {
      id: 1,
      title: "Prime Land",
      description:
        "Plotted developments offer a rare chance to own prime developed land in high growth micro market within large cities. Located in growth hubs, they promise flexibility, appreciation, and unmatched investment potential. Don’t miss out!",
      image: "img9.png",
    },
    {
      id: 2,
      title: "Rental Housing",
      description:
        "Residential apartments promise stable rental income and long-term appreciation, driven by ever-growing demand and infrastructure development. A low-risk, dependable investment, they’re the ideal choice for those seeking consistent returns in a competitive market.",
      image: "img10.png",
    },
    {
      id: 3,
      title: "Alternate Housing",
      description:
        "Alternate housing such as hostels, retirement homes, holiday homes, service apartments caters to niche markets with rising demand. Offering better rental income than traditional properties along with capital appreciation and market resilience, these assets redefine diversification. Secure your stake in future-focused real estate!",
      image: "img11.png",
    },
    {
      id: 4,
      title: "GrowthX",
      description:
        "Under-construction RERA-approved residential properties offer unmatched potential for high returns and capital growth at lower entry prices. With demand soaring, choosing reputable developers ensures you capitalise on progress while mitigating risks. Secure your advantage early!",
      image: "img12.png",
    },
  ];

  return (
    <section className="relative bg-black py-20 overflow-hidden">
      {/* Decorative grid & highlights */}
      
      <img
        className="absolute w-[490px] h-12 left-[129px] top-[237px] opacity-70 mix-blend-lighten"
        src="img7.png"
      /> 
      <img
        className="absolute w-[490px] h-12 left-[900px] top-[749px] opacity-70 mix-blend-lighten"
        src="img7.png"
      />
      <img
        className="absolute w-[490px] h-12 left-[129px] top-[1260px] opacity-70 mix-blend-lighten"
        src="img7.png"
      />
      <img
        className="absolute w-[490px] h-12 left-[900px] top-[1773px] opacity-70 mix-blend-lighten"
        src="img7.png"
      />

      {/* Background grid overlays */}
      <img
        className="absolute w-[626px] h-96 left-[481px] top-[709px] opacity-50 mix-blend-lighten"
        src="img8.png"
      />
      <img
        className="absolute w-[539px] h-[475px] left-0 top-[88px] opacity-50 mix-blend-lighten"
        src="img8.png"
      />
      <img
        className="absolute w-[626px] h-96 left-[430px] top-[1175px] opacity-50 mix-blend-lighten"
        src="img8.png"
      />
      <img
        className="absolute w-[626px] h-96 left-[460px] top-[1711px] opacity-50 mix-blend-lighten"
        src="img8.png"
      />

      <div className="container mx-auto px-8 lg:px-16 relative z-10">
        {/* Heading */}
        <h2 className="text-center text-white text-5xl md:text-6xl font-extrabold font-['Arial'] leading-tight mb-20">
          Wealth-Building Classes <br /> Handpicked for you.
        </h2>

        {/* Cards */}
        <div className="space-y-32">
          {classes.map((item, index) => (
            <div
              key={item.id}
              className={`flex flex-col lg:flex-row items-center gap-16 ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image with double border */}
              <div className="relative inline-block  ">
                {/* Outer Border */}
                <div className="absolute -inset-4 rounded-[36px] border-2 border-green-600 z-0   bg-gradient-to-b from-[#001800] via-[#000400] to-[#001800]"></div>
                {/* Inner Border */}
                <div className="absolute -inset-1 rounded-[36px]  bg-gradient-to-b from-[#00BA00] via-[#000200] to-[#00BA00] z-0"></div>
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="relative w-96 h-96 object-cover rounded-[30px] "

                  //relative w-96 h-96 object-cover rounded-[30px]   absolute inset-2 rounded-[30px] border-2 border-green-400
                />
              </div>

              {/* Text */}
              <div className="max-w-2xl text-center lg:text-center space-y-6">
                <h3 className="text-white text-4xl md:text-5xl font-extrabold font-['Arial']">
                  {item.title}
                </h3>
                <p className="text-white text-lg md:text-xl font-semibold font-['Arial'] leading-relaxed text-justify">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export const InvestmentSection: React.FC = () => {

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
  {/* Left Image */}
  <img
    className="absolute left-0 mix-blend-lighten"
    src="img13.png"
    alt="Left"
  />

  {/* Text Center */}
  <div className="text-center">
    <h2 className="text-5xl font-bold text-white mb-2">
      Start Investing In Just
    </h2>
     <h2 className="text-4xl font-bold text-white mb-2">
      A Few Steps
    </h2>
  </div>

  {/* Right Image */}
  <img
    className="absolute right-0 mix-blend-lighten"
    src="img14.png"
    alt="Right"
  />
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
    <div className="absolute hidden lg:block top-[130px] left-0 right-0 border-t-2 border-dashed border-green-600 z-0"></div>
  </div>

        <div className="py-20 relative">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-2">
          Why Invest Through
        </h2>
        <h2 className="text-4xl font-bold text-green-400">
          Share Sampatti ?
        </h2>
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

           <div className="flex justify-center mt-6 items-center">
  <img
    className="w-[551px] h-[373px]  opacity-70 mix-blend-lighten"
    src="img15.png"
    alt="Centered Image"
  />
</div>
        </div>
      </div>
    </div>
      </div>

    </section>
  );
};

export const TestimonialCarousel: React.FC = () => {
  const testimonials = [
    { name: "Harshit", text: "I am writing to commend your organization for providing top-notch service. From start to finish, the process was seamless, and the results exceeded my expectations." },
    { name: "Kunal", text: "They provided me with the best price at that location, guiding me to grow my investment better at the lowest risk possible!" },
    { name: "Aniket", text: "Knowing that I have a stake in the smart city of the future gives me a sense of security. I would 100% recommend Palm Villa." },
    { name: "Yash", text: "From the seamless buying process to the promising future of the region, everything has exceeded my expectations." },
    { name: "Shubham", text: "In the realm of investments and business overall, the character of the person or organization is extremely significant." },
    { name: "Nikhil", text: "This platform made investing simple and transparent. The support team is fantastic." },
    { name: "Priya", text: "I feel confident about my investment decisions thanks to their detailed insights." },
    { name: "Aman", text: "Their platform is a game changer for real estate investment opportunities." },
    { name: "Rohit", text: "I am impressed by their professionalism and the way they guided me throughout." },
      { name: "Yash", text: "From the seamless buying process to the promising future of the region, everything has exceeded my expectations." },
    { name: "Shubham", text: "In the realm of investments and business overall, the character of the person or organization is extremely significant." },
    { name: "Nikhil", text: "This platform made investing simple and transparent. The support team is fantastic." },
    { name: "Priya", text: "I feel confident about my investment decisions thanks to their detailed insights." },
    { name: "Aman", text: "Their platform is a game changer for real estate investment opportunities." },
    { name: "Rohit", text: "I am impressed by their professionalism and the way they guided me throughout." },
  ];

  const firstRow = testimonials.slice(0, 4);
  const secondRow = testimonials.slice(4); // everything after the first 4

  const row2Ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startScrollLeft, setStartScrollLeft] = useState(0);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!row2Ref.current) return;
    setDragging(true);
    row2Ref.current.setPointerCapture(e.pointerId);
    setStartX(e.clientX);
    setStartScrollLeft(row2Ref.current.scrollLeft);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !row2Ref.current) return;
    const dx = e.clientX - startX;
    row2Ref.current.scrollLeft = startScrollLeft - dx; // drag to scroll
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!row2Ref.current) return;
    setDragging(false);
    row2Ref.current.releasePointerCapture(e.pointerId);
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Convert vertical wheel to horizontal scroll
    if (!row2Ref.current) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      row2Ref.current.scrollLeft += e.deltaY;
    }
  };

  const Card: React.FC<{ name: string; text: string }> = ({ name, text }) => (
    <div
      className="flex-1 min-w-[250px] max-w-[300px] h-40 bg-gradient-to-b from-neutral-950 via-black to-neutral-950 
           rounded-xl shadow-[inset_0px_4px_4px_rgba(5,136,5,0.25)] 
           border-t-2 border-green-600 p-4"

    >
      <h3 className="text-green-300 font-semibold mb-2">{name}</h3>
      <p className="text-green-300 text-sm leading-snug">{text}</p>
    </div>
  );

  return (
    <div className="relative w-full max-w-7xl mx-auto py-10 space-y-8">
      {/* Hide scrollbars helper (scoped) */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Row 1: exactly first 4 cards, static */}
      <div className="flex gap-6 justify-center flex-wrap">
        {firstRow.map((t, i) => (
          <Card key={`r1-${i}`} name={t.name} text={t.text} />
        ))}
      </div>

      {/* Row 2: the rest; becomes horizontally scrollable/drag if > 4 more (i.e., total > 8) */}
      {secondRow.length > 0 && (
        <div
          ref={row2Ref}
          className={`relative no-scrollbar select-none ${
            secondRow.length > 4 ? "overflow-x-auto" : "overflow-x-hidden"
          }`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          onWheel={onWheel}
        >
          <div
            className={`flex gap-6 px-2 ${
              secondRow.length > 4 ? "pr-8" : ""
            } cursor-grab ${dragging ? "cursor-grabbing" : ""}`}
          >
            {secondRow.map((t, i) => (
              <Card key={`r2-${i}`} name={t.name} text={t.text} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


export const Footer: React.FC = () => (
  <footer className="relative bg-black text-white relative mix-blend-lighten">
    <img
        className="absolute w-[444px] h-[295px] left-0 top-0  opacity-40 mix-blend-lighten"
        src="img8.png"
      />
      <img
        className="absolute w-[444px] h-[295px] right-0 top-0  opacity-40 mix-blend-lighten"
        src="img8.png"
      />

    <div className="relative px-6 py-12">
      
      {/* ==== Top Banner ==== */}
       <section className="p-8 mx-auto absolute top-[0px] left-[130px]">
      {/* Outer Glow Wrapper */}
      <div className=" p-[2px] rounded-[30px] bg-gradient-to-r from-[#00BA00] via-[#000200] to-[#00BA00]">
        <div className="relative h-[250px] px-6 md:px-12 py-4 grid grid-cols-3 items-center bg-black rounded-[28px] text-center">
        
        {/* Left Image */}
        <div className="relative w-15 md:w-56">
          <img src="img16.png" alt="Property Showcase" className="absolute left-[-70px] top-[-115px] w-full h-[240px] object-contain" />
        </div>
           <h2 className="absolute text-2xl md:text-6xl font-bold mb-6 left-[270px] top-2">Invest in Share Sampatti</h2>
            <h3 className="text-lg md:text-2xl font-semibold mt-10 text-gray-200 absolute left-[390px] top-12">
            Your Gateway to Real Estate Wealth
          </h3>
        {/* Center Content */}
        <div className="text-center">
          <p className="text-sm md:text-base text-gray-300 max-w-3xl mx-auto mt-28 leading-relaxed">
            Buy and sell property with ease on Share Sampatti. <br />
            Start investing in real estate from anywhere<br />secure, smart, and profitable.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-30 md:w-56 absolute right-20 bottom-0">
          <img src="img17.png" alt="Mobile Showcase" className="w-full h-auto object-contain" />
        </div>
      </div>
      </div>
      </section>
          </div>
      

      {/* ==== Bottom Section ==== */}
      <div className="h-[450px] w-full rounded-[30px] border border-green-500 mt-[100px] bg-black shadow-[0_0_30px_5px_rgba(0,186,0,0.6)]">
      <div className="grid md:grid-cols-2 gap-12 ml-36 mt-48 text-center md:text-left">
        
        {/* Left Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <img src="logo.png" alt="Share Sampatti" className="w-10 h-10" />
            <span className="text-xl font-bold">Share Sampatti</span>
          </div>
          
          <p className="text-gray-300 text-sm">
            Buy and sell property with ease on Share Sampatti. <br />
            Invest in real estate anytime, anywhere. <br />
            Secure, smart, and highly profitable.
          </p>
          <div className="flex justify-center md:justify-start space-x-4 pt-2">
            <a href="#"><FaLinkedin className="w-6 h-6 text-blue-500" /></a>
            <a href="#"><FaInstagram className="w-6 h-6 text-pink-500" /></a>
            <a href="#"><FaFacebook className="w-6 h-6 text-blue-600" /></a>
          </div>
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-2">
        <div>
          <h4 className="font-semibold mb-4">About Us</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#" className="hover:text-green-400">FAQ</a></li>
            <li><a href="#" className="hover:text-green-400">About Us</a></li>
            <li><a href="#" className="hover:text-green-400">Contact Us</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li className="flex justify-center md:justify-start items-center space-x-2">
              <Mail className="w-4 h-4 text-green-400" />
              <span>sharesampatti@gmail.com</span>
            </li>
            <li className="flex justify-center md:justify-start items-center space-x-2">
              <Phone className="w-4 h-4 text-green-400" />
              <span>9352311757</span>
            </li>
          </ul>
        </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 text-center text-gray-400 text-sm">
        © 2024 Share Sampatti. All rights reserved.
      </div>
      </div>
  </footer>
);
