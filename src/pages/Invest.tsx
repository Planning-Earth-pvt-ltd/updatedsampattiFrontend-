import React from "react";
import { Header } from "../components/Navbar";
import { Footer } from "../components/Footer";

const Invest = () => {
  const properties = [
    {
      id: 1,
      title: "Himachal Prime Land Investment Opportunity",
      price: "₹ 16260.79",
      image: "img9.png",
    },
    {
      id: 2,
      title: "Mohali Prime Land Investment Opportunity",
      price: "₹ 16260.79",
      image: "img9.png",
    },
    {
      id: 3,
      title: "Dholera Prime Land Investment Opportunity",
      price: "₹ 16260.79",
      image: "img9.png",
    },
    {
      id: 4,
      title: "Jaipur Prime Land Investment Opportunity",
      price: "₹ 16260.79",
      image: "img9.png",
    },
  ];

  return (
    <>
      <Header />
      <section className="relative min-h-screen bg-black pt-16 text-white overflow-hidden pb-12">
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url('img18.png')` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="flex items-center justify-center mb-16 mt-36 relative">
          <img
            className="absolute left-0 mix-blend-lighten opacity-80"
            src="img13.png"
            alt="Left"
          />
          <div className="text-center">
            <h2 className="text-5xl font-bold text-white mb-2 mt-2">
              Invest In Real Estate
            </h2>
            <h2 className="text-5xl font-bold text-white mb-2">
              1 SQFT at a Time
            </h2>
          </div>
          <img
            className="absolute right-0 mix-blend-lighten opacity-80"
            src="img14.png"
            alt="Right"
          />
        </div>

<div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-center mb-20">
  <div>
    <div className="mx-auto mb-4 w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-white">
      <img src="img25.png" alt="Step 1" className="w-full h-full object-contain" />
    </div>
    <p>
      Punch an Order to Buy/Sell SQFT (Real Estate Backed Investment
      Tokens) of your choice
    </p>
  </div>

  <div>
    <div className="mx-auto mb-4 w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-white">
      <img src="img26.png" alt="Step 2" className="w-full h-full object-contain" />
    </div>
    <p>
      Choose a Market Price or Limit Price for your Orders. Market Price
      is algorithm determined, Limit Price is your choice
    </p>
  </div>

  <div>
    <div className="mx-auto mb-4 w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-white">
      <img src="img27.png" alt="Step 3" className="w-full h-full object-contain" />
    </div>
    <p>
      Wait for the Platform’s automatic settlement system to match your
      order with another user
    </p>
  </div>

  <div>
    <div className="mx-auto mb-4 w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-white">
      <img src="img28.png" alt="Step 4" className="w-full h-full object-contain" />
    </div>
    <p>
      Your wallet will be credited with money or SQFT, as applicable
    </p>
  </div>
</div>


        <div className="relative z-10 max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold mb-8">Properties</h3>
          <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 hide-scrollbar">
            {properties.map((property) => (
              <div
                key={property.id}
                className="min-w-[400px] max-w-[420px] snap-center flex-shrink-0 px-1"
              >
                <div className="p-[2px] rounded-2xl bg-gradient-to-b from-[#00BA00] via-black to-[#00BA00]">
                  <div className="bg-black rounded-2xl p-6 h-[230px] flex flex-col justify-between">
                    <h4 className="text-lg font-semibold mb-2">
                      {property.title}
                    </h4>
                    <p className="mb-2">Market Price: {property.price}</p>
                    <button className="text-green-400 underline mb-4 text-sm">
                      Know More
                    </button>
                    <button className="bg-white text-black px-6 py-2 rounded-full font-bold">
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Invest;
