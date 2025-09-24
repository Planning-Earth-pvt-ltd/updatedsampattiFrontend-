import { Mail, Phone } from "lucide-react";
import { FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

export const Footer: React.FC = () => (
  <footer className="relative bg-black text-white">
    {/* ==== Bottom Section ==== */}
    <div className="w-full rounded-[30px] border border-green-500 bg-black shadow-[0_0_30px_5px_rgba(0,186,0,0.6)] h-auto md:h-[350px] p-6 md:p-0">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 md:ml-36 md:mt-16 text-center md:text-left">
        
        {/* Left Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <img src="logo.png" alt="Share Sampatti" className="w-14 h-14 md:w-16 md:h-16" />
            <span className="text-lg md:text-xl font-bold">Share Sampatti</span>
          </div>
          <p className="text-gray-300 text-sm">
            Buy and sell property with ease on Share Sampatti. <br className="hidden md:block" />
            Invest in real estate anytime, anywhere. <br className="hidden md:block" />
            Secure, smart, and highly profitable.
          </p>
          <div className="flex justify-center md:justify-start space-x-4 pt-2">
            <a href="#"><FaLinkedin className="w-5 h-5 md:w-6 md:h-6 text-blue-500" /></a>
            <a href="#"><FaInstagram className="w-5 h-5 md:w-6 md:h-6 text-pink-500" /></a>
            <a href="#"><FaFacebook className="w-5 h-5 md:w-6 md:h-6 text-blue-600" /></a>
          </div>
        </div>

        {/* Middle + Right Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-0">
          <div>
            <h4 className="font-semibold mb-3 md:mb-4">About Us</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-green-400">FAQ</a></li>
              <li><a href="#" className="hover:text-green-400">About Us</a></li>
              <li><a href="#" className="hover:text-green-400">Contact Us</a></li>
            </ul>
          </div>

          {/* Right Section */}
          <div>
            <h4 className="font-semibold mb-3 md:mb-4">Contact Us</h4>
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
      <div className="mt-8 md:mt-12 text-center text-gray-400 text-xs md:text-sm">
        © 2024 Share Sampatti. All rights reserved.
      </div>
    </div>
  </footer>
);
