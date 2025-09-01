import React from 'react';
import { Heart } from 'lucide-react';

const Memories = () => {
  const memories = [
    {
      date: "First Meeting",
      title: "The Day Everything Changed",
      description: "I still remember the way you smiled when we first met. That moment changed everything for me."
    },
    {
      date: "First Kiss",
      title: "Magic in the Air",
      description: "Under the starlight, time stopped. It was perfect, just like you."
    },
    {
      date: "Our First Trip",
      title: "Adventure Together",
      description: "Exploring new places with you showed me that home isn't a place, it's a person."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Our Special Moments
      </h1>
      <div className="space-y-8">
        {memories.map((memory, index) => (
          <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mr-4">
                <Heart className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{memory.title}</h3>
                <p className="text-pink-600 font-medium">{memory.date}</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">{memory.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Memories;