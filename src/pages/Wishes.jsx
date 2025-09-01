import React from 'react';
import { Sparkles } from 'lucide-react';

const Wishes = () => {
  const wishes = [
    "May your smile never fade",
    "May every day bring you joy",
    "May our love grow stronger",
    "May your dreams come true",
    "May happiness follow you everywhere"
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        My Wishes for You
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {wishes.map((wish, index) => (
          <div key={index} className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center mb-4">
              <Sparkles className="text-pink-500 mr-3" size={28} />
              <span className="text-2xl">✨</span>
            </div>
            <p className="text-lg font-semibold text-gray-800">{wish}</p>
          </div>
        ))}
      </div>
      <div className="text-center mt-12">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg inline-block">
          <p className="text-xl text-gray-700 italic">
            "Every wish I make is for your happiness, because your joy is my joy."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Wishes;