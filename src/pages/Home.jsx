import React, { useState, useEffect } from "react";
import { Heart, Sparkles, Star, ChevronDown, Cloud, Flower2 } from "lucide-react";
import jaaniHome from "../assets/jaani-home.jpg"

const Home = () => {
  const [showScrollPrompt, setShowScrollPrompt] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollPrompt(false);
      } else {
        setShowScrollPrompt(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-sky-100 via-pink-50 to-lavender-200">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating clouds */}
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="absolute w-40 h-20 bg-white/90 rounded-full filter blur-xl animate-float-slow"
            style={{
              left: `${5 + i * 15}%`,
              top: `${10 + (i % 3) * 25}%`,
              animationDelay: `${i * 2}s`,
            }}
          />
        ))}
        
        {/* Floating hearts */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-5 h-5 text-pink-300 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            <Heart size={20} fill="currentColor" />
          </div>
        ))}
        
        {/* Sparkles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: '3s'
            }}
          />
        ))}
        
        {/* Floating flowers */}
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300/70 animate-float-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 1.5}s`,
            }}
          >
            <Flower2 size={24} />
          </div>
        ))}
      </div>

      {/* Center Card */}
      <div className="text-center z-20 bg-white/95 backdrop-blur-2xl rounded-3xl p-8 md:p-14 shadow-2xl max-w-4xl mx-6 transform transition-all duration-700 hover:shadow-2xl hover:shadow-pink-200/50 border-2 border-white/80 relative overflow-hidden">
        
        {/* Corner decorations */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-pink-400/60 rounded-tl-2xl"></div>
        <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-pink-400/60 rounded-tr-2xl"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-pink-400/60 rounded-bl-2xl"></div>
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-pink-400/60 rounded-br-2xl"></div>
        
        {/* Big Image with Ghibli style frame */}
        <div className="flex justify-center mb-10 relative">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-300/30 to-purple-300/30 rounded-3xl blur-lg -z-10"></div>
            
            <img
              src={jaaniHome}
              alt="Cutiee patutiie"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-xl border-4 border-white/80 transform transition-all duration-500 hover:scale-105 hover:rotate-2"
            />
            
            {/* Decorative corner elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-pink-400 rounded-tl-lg opacity-70"></div>
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-4 border-r-4 border-pink-400 rounded-tr-lg opacity-70"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-4 border-l-4 border-pink-400 rounded-bl-lg opacity-70"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-pink-400 rounded-br-lg opacity-70"></div>
            
            {/* Floating elements around image */}
            <div className="absolute -top-6 -right-6 animate-bounce delay-300">
              <Heart className="text-pink-400" size={28} fill="currentColor" />
            </div>
            <div className="absolute -bottom-6 -left-6 animate-bounce delay-700">
              <Star className="text-yellow-400" size={24} fill="currentColor" />
            </div>
            <div className="absolute -top-6 -left-6 animate-bounce delay-500">
              <Sparkles className="text-purple-400" size={24} />
            </div>
            <div className="absolute -bottom-6 -right-6 animate-bounce delay-900">
              <Flower2 className="text-pink-400" size={24} />
            </div>
          </div>
        </div>

        {/* Heading with animation */}
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent mb-6 drop-shadow-md animate-fade-in">
          Welcome Beautiful
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed max-w-2xl mx-auto font-light">
          This is a magical space created just for you, filled with love, memories,  
          and a surprise.
        </p>

        {/* Magical elements */}
        {/* <div className="flex justify-center space-x-6 mb-10">
          <div className="flex flex-col items-center p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl shadow-md border border-pink-100 transform hover:scale-105 transition-transform duration-300">
            <Sparkles className="text-purple-500 mb-2" size={28} />
            <span className="text-purple-700 font-medium">Magical</span>
          </div>
          
          <div className="flex flex-col items-center p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-md border border-amber-100 transform hover:scale-105 transition-transform duration-300">
            <Star className="text-amber-500 mb-2" size={28} fill="currentColor" />
            <span className="text-amber-700 font-medium">Special</span>
          </div>
          
          <div className="flex flex-col items-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-md border border-blue-100 transform hover:scale-105 transition-transform duration-300">
            <Heart className="text-pink-500 mb-2" size={28} fill="currentColor" />
            <span className="text-blue-700 font-medium">Loving</span>
          </div>
        </div> */}

        {/* Floating Hearts with interaction */}
        <div className="flex justify-center space-x-6 mb-8">
          <Heart className="text-pink-500 animate-float delay-100 cursor-pointer hover:scale-125 transition-transform" size={40} fill="currentColor" />
          <Heart className="text-purple-500 animate-float delay-300 cursor-pointer hover:scale-125 transition-transform" size={40} fill="currentColor" />
          <Heart className="text-indigo-500 animate-float delay-500 cursor-pointer hover:scale-125 transition-transform" size={40} fill="currentColor" />
        </div>
        
        {/* Secret message that appears on hover */}
        <div className="mt-8 opacity-0 hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-r from-pink-100 to-purple-100 p-3 rounded-full">
          <p className="text-pink-600 font-semibold">You make every day magical ✨</p>
        </div>
      </div>

      {/* Glow Effect Behind Card */}
      <div className="absolute inset-0 flex items-center justify-center -z-10">
        <div className="w-[500px] h-[500px] bg-pink-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-400/20 rounded-full blur-2xl animate-pulse-slow delay-1000"></div>
        <div className="absolute w-[300px] h-[300px] bg-blue-400/20 rounded-full blur-xl animate-pulse-slow delay-2000"></div>
      </div>
      
      {/* Scroll prompt */}
      {showScrollPrompt && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-pink-500 bg-white/80 rounded-full p-2 shadow-md">
            <span className="text-sm mb-1">Scroll to explore</span>
            <ChevronDown size={20} />
          </div>
        </div>
      )}
      
      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(5deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1.5s ease-out; }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Home;