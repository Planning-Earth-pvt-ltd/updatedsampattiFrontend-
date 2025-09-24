import React from "react";
import { Header } from "../components/Navbar";
import { Footer } from "../components/Footer";
 import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Contact: React.FC = () => {
    const contactPosition: [number, number] = [30.696723, 76.720525]; // Coordinates for Mohali


  return (
    <>
      <Header />
      <section className="relative min-h-screen bg-black overflow-hidden flex flex-col items-center justify-start pt-24 pb-36">
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url('img18.png')` }}
        ></div>
        <div className="absolute inset-0 bg-black opacity-60"></div> 

        <div className="relative z-10 w-full max-w-6xl mt-20 mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
            Contact Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-16">
            <div className="p-[3px] rounded-[20px] bg-gradient-to-b from-[#00BA00] via-[#000200] to-[#00BA00]">
              <div className="bg-black rounded-2xl p-6 ">
                <div className="bg-[#1A371F] rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-6">
                  Get in Touch
                </h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Enter your Full Name"
                      className="w-full rounded-lg p-3 bg-white text-black placeholder-gray-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Enter valid Phone Number"
                      className="w-full rounded-lg p-3 bg-white text-black placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter Email id"
                    className="w-full rounded-lg p-3 bg-white text-black placeholder-gray-400 focus:outline-none"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    className="w-full rounded-lg p-3 bg-white text-black placeholder-gray-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg transition"
                  >
                    Send Message
                  </button>
                </form>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg mt-8">

<MapContainer
      center={contactPosition}
      zoom={15}
      style={{ height: "390px", width: "100%", borderRadius: "16px" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={contactPosition}>
        <Popup>
          📍 Planning Earth Private Limited
        </Popup>
      </Marker>
    </MapContainer>

            </div>
          </div>

<div className="text-left text-white">
  <h3 className="text-4xl mt-32 font-semibold mb-10">
    Looking for something else ?
  </h3>
  <div className="grid grid-cols-1 md:grid-cols-3 max-w-4xl mx-auto divide-y md:divide-y-0 md:divide-x divide-green-600">
    <div className="flex flex-col items-center px-6 py-6">
      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black text-2xl mb-4">
        📞
      </div>
      <p className="mb-4 text-gray-300 text-center">
        Start your investment journey by signing-up.
      </p>
      <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg">
        Sign Up
      </button>
    </div>
    <div className="flex flex-col items-center px-6 py-6">
      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black text-2xl mb-4">
        ❓
      </div>
      <p className="mb-4 text-gray-300 text-center">
        Read our FAQs to learn more about how works.
      </p>
      <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg">
        FAQs
      </button>
    </div>
    <div className="flex flex-col items-center px-6 py-6">
      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black text-2xl mb-4">
        ℹ️
      </div>
      <p className="mb-4 text-gray-300 text-center">
        Visit ‘About Us’ page to learn more about our story.
      </p>
      <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg">
        About Us
      </button>
    </div>
  </div>
</div>

        </div>
      </section>
      <Footer />
    </>
  );
};

export default Contact;
