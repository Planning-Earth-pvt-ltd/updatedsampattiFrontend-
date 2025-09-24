import React, { useState } from "react";
import { Header } from "../components/Navbar";
import { Footer } from "../components/Footer";
import {USER_AUTH,ENDPOINTS } from "../utils/constants";

const SignUp: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    terms: false,
  });
  const [errors, setErrors] = useState({
  name: "",
  phone: "",
  email: "",
  password: "",
  terms: "",
});

const [showPassword, setShowPassword] = useState(false);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const newErrors = {
    name: validateName(formData.name),
    phone: validatePhone(formData.phone),
    email: validateEmail(formData.email),
    password: validatePassword(formData.password),
    terms: validateTerms(formData.terms),
  };
  setErrors(newErrors);

  if (Object.values(newErrors).some((err) => err !== "")) return;

  try {
    const payload = {
      fullName: formData.name,
      email: formData.email,
      password: formData.password,
      phoneNumber: formData.phone,
      platform: "web",
    };

    const res = await fetch(`${USER_AUTH}${ENDPOINTS.signup}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    console.log("Response:", data);

    if (res.ok && data.success) {
      alert("Signup successful!");
    } else {
      alert(data.message || "Signup failed!");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Signup failed!");
  }
};




const validateName = (name: string) => {
  if (!name.trim()) return "Name is required";
  if (name.length < 3) return "Name must be at least 3 characters";
  return "";
};

const validatePhone = (phone: string) => {
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phone.trim()) return "Phone number is required";
  if (!phoneRegex.test(phone)) return "Enter a valid 10-digit phone number";
  return "";
};

const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) return "Email is required";
  if (!emailRegex.test(email)) return "Enter a valid email";
  return "";
};

const validatePassword = (password: string) => {
  if (!password) return "Password is required";
  if (password.length < 6) return "Password must be at least 6 characters";
  if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter";
  if (!/[0-9]/.test(password)) return "Password must contain at least one number";
  return "";
};

const validateTerms = (terms: boolean) => {
  if (!terms) return "You must accept the terms and conditions";
  return "";
};


  return (
  <>
    <Header />
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center pb-36">
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: `url('img18.png')` }}
      ></div>
      <div className="absolute inset-0 bg-black opacity-60"></div>
      
      <div className="p-[3px] rounded-[20px] p-10 mt-24 mb-[-60px] md:mt-48 md:mb-8 bg-gradient-to-b from-[#00BA00] via-[#000200] to-[#00BA00] w-full max-w-md md:max-w-[900px]">
        <div className="relative z-10 bg-black rounded-2xl p-6 w-full">
          <div className="bg-[#1A371F] rounded-[50px] flex flex-col md:flex-row items-center justify-center">
            
            <div className="md:hidden flex items-center justify-center my-2">
              <div className="bg-[#001d00] rounded-[30px] shadow-[inset_1px_1px_15px_1px_rgba(143,_255,_143,_0.35)] backdrop-blur-2xl p-4">
                <img src="logo.png" alt="Logo" className="w-14 h-14" />
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex-1 text-white space-y-5 p-7 py-4 md:mr-12"
            >
              <h2 className="text-5xl mx-12 md:mx-24">Sign Up</h2>
              <p className="text-gray-300 text-sm mx-2 md:mx-14">
                If You Are New Member, Easily Sign Up
              </p>
              <div className="relative w-full">
  <img
    src="img19.svg"
    alt="icon"
    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
  />
  <input
    type="text"
    name="name"
    placeholder="Enter your Full Name"
    value={formData.name}
    onChange={handleChange}
    required
    className="w-full p-3 pl-10 rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
  />
  {errors.name && (
    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
  )}
</div>

              <div className="relative w-full">
  <img
    src="img20.svg"
    alt="icon"
    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
  />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter valid Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full p-3 pl-10 rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
               <div className="relative w-full">
  <img
    src="img21.svg"
    alt="icon"
    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
  />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 pl-10 rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              </div>

               <div className="relative w-full">
      <img
        src="img22.svg"
        alt="icon"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
      />
      <input
        type={showPassword ? "text" : "password"}
        name="password"
        placeholder="Enter Password"
        value={formData.password}
        onChange={handleChange}
        required
        className="w-full p-3 pl-10 pr-10 rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      <img
        src="img23.svg"
        alt="toggle password"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer"
      />
      {errors.password && (
        <p className="text-red-500 text-sm mt-1">{errors.password}</p>
      )}
    </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  className="w-4 h-4 accent-green-500"
                />
                <label className="text-sm text-gray-300">
                  I accept terms and condition
                </label>
                {errors.terms && <p className="text-red-500 text-sm">{errors.terms}</p>}
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition duration-200"
              >
                Sign Up
              </button>

              <p className="text-sm text-gray-400 text-center">
                Have Account?{" "}
                <a href="/login" className="text-green-400 hover:underline">
                  Log In
                </a>
              </p>
            </form>

            <div className="flex-1 hidden md:flex items-center justify-center">
              <div className="bg-[#001d00] rounded-[50px] shadow-[inset_1px_1px_20px_2px_rgba(143,_255,_143,_0.35)] backdrop-blur-2xl">
                <img src="logo.png" alt="Logo" className="w-40 h-40 my-52 mx-28" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
    <Footer />
  </>
);

};

export default SignUp;





