import React from 'react';
import { Navbar } from '../Innerpart/Navbar';
import { InvestSec } from '../Innerpart/InvestSec';
import { Footer } from '../components/Footer';
import { FiltersPage } from '../Innerpart/FiltersPage';

const Dashboard = () => {
  return (
    <>
    <Navbar/>
      <section className="relative w-5/5 h-[80vh] flex items-center justify-center overflow-hidden rounded-3xl shadow-lg m-8 mt-32 mx-28">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="dashB.mp4"
          autoPlay
          loop
          muted
          playsInline
        ></video>

        <div className="absolute top-1/2 left-8 -translate-y-1/2 text-white text-left">
  <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
    Let’s <br />
    Find Property <br />
    <h1 className="text-[6rem] sm:text-[10rem] lg:text-[12rem] font-extrabold">Here</h1>
  </h1>
  <p className="mt-4 text-sm sm:text-base italic">
    Welcome to Share Sampatti — one of India’s top real estate <br />
    platforms where you can easily search, buy, sell, and invest in <br />
    property.
  </p>
</div>

      </section>
    <FiltersPage/>
    <InvestSec/>
    <Footer/>
    </>
  )
}

export default Dashboard
