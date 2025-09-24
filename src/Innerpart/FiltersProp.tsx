import React, { useEffect, useState } from "react";
import axios from "axios";
import {USER_PROP,ENDPOINTS} from '../utils/constants';

enum PropertyCategory {
  Residential = "Residential",
  Commercial = "Commercial",
  Industrial = "Industrial",
  Land = "Land",
}

interface Property {
  id: string;
  title: string;
  description: string;
  address: string;
  city: string;
  state: string;
  propertyCategory: string; // API returns string
  propertyType: string;
  images: string[];
  status: string;
}

export const FiltersProp: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedCity, setSelectedState] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory | null>(null);

  const fetchProperties = async () => {
    try {
      let url = USER_PROP+ENDPOINTS.FILTERS;
      const params: { city?: string; category?: string } = {};

      if (selectedCity) params.city = selectedCity;
      if (selectedCategory) params.category = selectedCategory;

      const query = new URLSearchParams(params).toString();
      if (query) url += `?${query}`;

      const res = await axios.get<Property[]>(url);
      setProperties(res.data);
    } catch (err) {
      console.error("Error fetching properties", err);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [selectedCity, selectedCategory]);

  // Extract unique states dynamically from API data
  const City = Array.from(new Set(properties.map((p) => p.city)));

  return (
    <div className="bg-black min-h-screen text-white p-6 mt-28">

  <div className="text-5xl text-center font-bold bg-gradient-to-r from-[#ffffff] to-[#007928] mx-[430px] mb-12 bg-clip-text text-transparent">
    Find Your Property in Your <br/>
    Preferred City
  </div>

      <div className="flex justify-center space-x-6 mb-10 flex-wrap">
        {City.map((city) => (
          <div
            key={city}
            className={`relative w-[276px] h-[280px] rounded-2xl cursor-pointer overflow-hidden border-2 ${
              selectedCity === city ? "border-green-500" : "border-transparent"
            }`}
            onClick={() => setSelectedState(city === selectedCity ? null : city)}
          >
            <img
              src={`img12.png`}
              alt={city}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 left-0 ml-3 bg-white font-bold text-black px-4 rounded-2xl shadow-md">
              {city} Property
            </div>
          </div>
        ))}
      </div>

      {/* Category Tabs with White Outer Div */}
<div className="w-4/5 bg-[#00A738] py-1 mb-12 rounded-lg mx-auto">
  <div className="flex justify-evenly w-full">
  {Object.values(PropertyCategory).map((cat) => (
    <button
      key={cat}
      className={`w-36 py-2 rounded-lg font-medium transition-colors ${
        selectedCategory === cat
          ? "bg-white text-black"
          : "bg-[#00A738] text-black hover:bg-white"
      }`}
      onClick={() =>
        setSelectedCategory(cat === selectedCategory ? null : cat)
      }
    >
      {cat}
    </button>
  ))}
</div>

</div>


      {/* Property Cards      */}
      <div className="grid md:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto  gap-8">
        {properties.map((prop) => (
          <div
            key={prop.id}
            className="bg-white text-black rounded-2xl  shadow-lg overflow-hidden w-full mx-auto"
          >
            <img
              src={prop.images[0]}
              alt={prop.title}
              className="w-full h-64 p-6 object-cover"
            />
            <hr/>
            <div className="pb-4">
              <h3 className="font-bold text-green-600 text-xl mb-1 text-center">
                {prop.title}
              </h3>
              {/* <p className="text-sm text-gray-600 mb-1 text-center">{prop.address}</p> */}
              <p className="text-sm text-gray-600 mb-2 text-center">
                {prop.address},{prop.city}, {prop.state}
              </p>
              <div className="flex justify-center space-x-4 mt-4">
                <button className="px-5 bg-green-500 text-white rounded-lg hover:bg-green-600">
                  Buy Now
                </button>
                <button className="px-5 border border-green-500 text-green-500 rounded-lg hover:bg-green-50">
                  View More
                </button>
              </div>
            </div>
          </div>
        ))}
        {properties.length === 0 && (
          <p className="text-center col-span-full text-gray-400">
            No properties found
          </p>
        )}
      </div>
    </div>
  );
};
