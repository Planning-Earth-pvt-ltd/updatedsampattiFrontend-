import React,{useState} from 'react';
import { Header } from '../components/Navbar';
import { Footer } from '../components/Hcomponents';

const About = () => {
  return (
    <>
      <Header />
      <section className="relative min-h-screen bg-black pt-16 text-white overflow-hidden pb-12">
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url('img18.png')` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-70"></div>

        
        <div className="relative z-10 max-w-6xl mx-auto px-1 md:px-2 pt-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-10">About Us</h2>
              <p className="text-gray-300 mb-10 leading-relaxed">
                Invest in premium real estate through fractional ownership—
                own shares of verified properties, earn rental income, and sell
                anytime at real market value.
              </p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Our platform combines modern fintech and traditional real estate,
                offering a seamless, digital-first way to buy, sell, and manage
                property investments.
              </p>
              <button className="bg-white text-green-600 ml-32 px-8 py-2 rounded-xl font-semibold hover:bg-green-100 transition">
                <h2 className="text-2xl">Start Invest</h2>
              </button>
            </div>


             <div className="p-[2px] mt-16 rounded-[20px] bg-gradient-to-b from-[#00BA00] via-[#000200] to-[#00BA00]">
          <div className="bg-black rounded-2xl p-1">
              <img src="img24.png" alt="Real Estate" className="w-full h-76 object-cover" />
            </div>
            </div>


          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
            <div>
              <h3 className="text-4xl font-bold mb-4">
                What do we stand and what<br/> do we seek for
              </h3>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-300 ml-8 leading-relaxed mb-12 text-justify">
                To democratize real estate ownership by making property investment
                accessible, transparent, and rewarding for everyone—regardless of
                their budget or background. We envision a world where anyone can
                build wealth through real estate, one share at a time.
              </p>

              <h3 className="text-4xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-300 ml-8 leading-relaxed text-justify">
                Our mission is to redefine how people buy, sell, and invest in
                real estate by combining traditional property models with
                cutting-edge technology. Through our app and website, we empower
                users to co-own verified, high-quality properties, earn passive
                income, and trade shares effortlessly using real-time market
                data—all in a secure and fully digital ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Management/>
      <Footer />
    </>
  );
};

export default About;


const Management: React.FC = () => {
  return (
    <section className="py-20 w-full bg-black pt-8">
      <div className=" w-full px-4">
       <div className="flex items-center justify-center mb-16 relative">
  <img
    className="absolute left-0 mix-blend-lighten opacity-80"
    src="img13.png"
    alt="Left"
  />
  <div className="text-center">
    <h2 className="text-5xl font-bold text-white mb-2 mt-2">
      Our Management
    </h2>
     <h2 className="text-4xl font-bold text-white mb-2">
      Team
    </h2>
  </div>
  <img
    className="absolute right-0 mix-blend-lighten opacity-80"
    src="img14.png"
    alt="Right"
  />
</div>
 <section className="py-20 w-full bg-black text-white relative overflow-hidden">
      <div className="w-full px-4 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center mb-2">
          {[
            { name: "Mrs. Anjum Sethi", img: "Anjum.png" },
            { name: "Mr. Himanshu Sethi", img: "Himanshu.png" },
            { name: "Mr. Vinay Sethi", img: "Vinay.png" },
            { name: "Mr. Tanmay Sethi", img: "Tanmay.png" },
          ].map((member, index) => (
            <div key={index}>
            <div className="p-[2px] rounded-[20px] bg-gradient-to-b from-[#00BA00] via-[#000200] to-[#00BA00]">
          <div className="bg-black rounded-2xl p-1">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-96 p-2 object-cover rounded-2xl"
              />
              </div>
            </div>
            <p className="text-white mt-4 text-2xl font-bold">{member.name}</p>
            </div>
          ))}
        </div>

        <div className="relative flex justify-center mb-3">
          <img
            src="img15.png"
            alt="Divider"
            className="w-[501px] h-[423px] opacity-70 mix-blend-lighten"
          />
        </div>

        <div className="text-center max-w-5xl mx-auto">
          <h3 className="text-[#02ff02] text-4xl font-bold mb-16">
            Behind the Platform
          </h3>
         <p className="text-gray-300 leading-relaxed text-center text-1xl max-w-4xl mx-auto px-4">
  Our platform offers a revolutionary approach to real estate through
  fractional ownership,<br/> allowing users to invest in premium residential
  and commercial properties without<br/> needing to purchase the entire
  asset. Instead, you can own a fraction or share of<br/> a property based
  on actual market rates and receive proportional benefits<br/> such as
  rental income, value appreciation, and the ability to sell your share<br/>
  anytime. The platform functions as a full-fledged real estate
  marketplace<br/> where users can discover, analyze, buy, sell, and track
  property<br/> investments—all from a single, easy-to-use digital
  interface.<br/> Whether you’re looking to co-own high-value commercial<br/>
  space, buy a luxury home outright, or diversify your<br/> investment
  portfolio through fractional real estate,<br/> our app and website make
  the entire process<br/> seamless, transparent, and legally<br/> compliant.
</p>

        </div>
      </div>
    </section>
      </div>

    </section>
  );
};
