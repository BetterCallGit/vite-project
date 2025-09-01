import React, { useState, useEffect } from 'react';
import { Gift, Heart, Sparkles, Star, MapPin, Clock, Music, Smile } from 'lucide-react';

const Surprise = () => {
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});

  // Calculate time until tomorrow at 2:00 PM
  useEffect(() => {
    if (revealed) {
      const calculateTimeLeft = () => {
        const now = new Date();
        let targetDate = new Date();
        
        // Set target to tomorrow at 2:00 PM
        targetDate.setDate(now.getDate() + 1);
        targetDate.setHours(14, 0, 0, 0);
        
        const difference = targetDate - now;
        
        if (difference > 0) {
          return {
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60)
          };
        }
        return {};
      };

      const timer = setInterval(() => {
        setTimeLeft(calculateTimeLeft());
      }, 1000);

      // Initialize immediately
      setTimeLeft(calculateTimeLeft());

      return () => clearInterval(timer);
    }
  }, [revealed]);

  const instructions = [
    {
      icon: <MapPin className="text-pink-500" size={28} />,
      text: "Reach Swargate Metro Station by 2:00 pm sharp ⏰",
      color: "bg-gradient-to-br from-pink-50 to-rose-50",
      border: "border-pink-200"
    },
    {
      icon: <Clock className="text-purple-500" size={28} />,
      text: "Wait for me near the main entrance 🤗",
      color: "bg-gradient-to-br from-purple-50 to-violet-50",
      border: "border-purple-200"
    },
    {
      icon: <Smile className="text-amber-500" size={28} />,
      text: "Keep your prettiest smile ready 😍",
      color: "bg-gradient-to-br from-amber-50 to-orange-50",
      border: "border-amber-200"
    },
    {
      icon: <Heart className="text-red-500" size={28} />,
      text: "Carry your happiness and excitement 🥰",
      color: "bg-gradient-to-br from-red-50 to-pink-50",
      border: "border-red-200"
    },
    {
      icon: <Sparkles className="text-indigo-500" size={28} />,
      text: "The rest… shhh 🤫 it's a surprise waiting for you 🎁✨",
      color: "bg-gradient-to-br from-indigo-50 to-purple-50",
      border: "border-indigo-200"
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating hearts */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 animate-float-slow"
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
        {[...Array(20)].map((_, i) => (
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
      </div>

      <div className="text-center z-20 max-w-3xl mx-4">
        {!revealed ? (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border-2 border-white relative overflow-hidden">
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-pink-400/60 rounded-tl-2xl"></div>
            <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-pink-400/60 rounded-tr-2xl"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-pink-400/60 rounded-bl-2xl"></div>
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-pink-400/60 rounded-br-2xl"></div>
            
            <div className="relative">
              <div className="absolute -top-10 -right-10">
                <Sparkles className="text-yellow-400 animate-spin-slow" size={40} />
              </div>
              <div className="absolute -bottom-8 -left-8">
                <Star className="text-pink-400 animate-pulse" size={32} fill="currentColor" />
              </div>
              
              <Gift className="mx-auto mb-8 text-pink-500 animate-bounce" size={90} />
              <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                Ready for Your Surprise?
              </h1>
              
              <button
                onClick={() => setRevealed(true)}
                className="relative bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white px-10 py-5 rounded-full text-xl font-semibold shadow-lg transform transition-all duration-300 hover:scale-110 hover:shadow-pink-300/50 group overflow-hidden"
              >
                <span className="flex items-center space-x-2 relative z-10">
                  <Sparkles size={22} className="animate-spin-slow" />
                  <span>Click to Reveal ✨</span>
                </span>
                
                {/* Button Glow */}
                <span className="absolute inset-0 rounded-full bg-pink-400/40 blur-2xl opacity-70 animate-pulse -z-10"></span>
                
                {/* Shimmer effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-white/80 relative overflow-hidden">
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-pink-400/60 rounded-tl-2xl"></div>
            <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-pink-400/60 rounded-tr-2xl"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-pink-400/60 rounded-bl-2xl"></div>
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-pink-400/60 rounded-br-2xl"></div>
            
            <div className="text-6xl mb-6 animate-bounce">🎉</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Your Surprise Awaits Tomorrow ❤️
            </h1>
            
            
            
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Follow these steps carefully, and tomorrow will be unforgettable:
            </p>

            {/* Instructions Cards */}
            <div className="grid gap-5 max-w-2xl mx-auto">
              {instructions.map((step, i) => (
                <div
                  key={i}
                  className={`${step.color} border-2 ${step.border} rounded-2xl p-5 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in`}
                  style={{ animationDelay: `${i * 0.2}s`, animationFillMode: 'forwards' }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-white p-3 rounded-full shadow-sm">
                      {step.icon}
                    </div>
                    <span className="text-lg font-medium text-gray-800">{step.text}</span>
                  </div>
                </div>
              ))}
            </div>
            <br></br><br></br>
            {/* Countdown Timer */}
            {timeLeft.hours !== undefined && (
              <div className="mb-8">
                {/* <h2 className="text-2xl font-semibold text-gray-700 mb-6">Countdown to Your Surprise 🎁</h2> */}
                <div className="flex justify-center space-x-3 md:space-x-6">
                  {/* Hours */}
                  <div className="relative">
                    <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 text-white rounded-2xl p-5 w-24 h-24 md:w-28 md:h-28 flex flex-col items-center justify-center shadow-xl transform transition-all duration-300 hover:scale-105">
                      <div className="text-3xl md:text-4xl font-bold drop-shadow-md">{String(timeLeft.hours).padStart(2, '0')}</div>
                      <div className="text-xs md:text-sm mt-1 opacity-90">Hours</div>
                    </div>
                    <div className="absolute -top-2 -right-2">
                      <Sparkles className="text-yellow-400" size={16} />
                    </div>
                  </div>
                  
                  {/* Separator */}
                  <div className="flex items-center justify-center text-3xl font-bold text-pink-500">:</div>
                  
                  {/* Minutes */}
                  <div className="relative">
                    <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 text-white rounded-2xl p-5 w-24 h-24 md:w-28 md:h-28 flex flex-col items-center justify-center shadow-xl transform transition-all duration-300 hover:scale-105">
                      <div className="text-3xl md:text-4xl font-bold drop-shadow-md">{String(timeLeft.minutes).padStart(2, '0')}</div>
                      <div className="text-xs md:text-sm mt-1 opacity-90">Minutes</div>
                    </div>
                    <div className="absolute -bottom-2 -left-2">
                      <Sparkles className="text-yellow-400" size={16} />
                    </div>
                  </div>
                  
                  {/* Separator */}
                  <div className="flex items-center justify-center text-3xl font-bold text-pink-500">:</div>
                  
                  {/* Seconds */}
                  <div className="relative">
                    <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 text-white rounded-2xl p-5 w-24 h-24 md:w-28 md:h-28 flex flex-col items-center justify-center shadow-xl transform transition-all duration-300 hover:scale-105">
                      <div className="text-3xl md:text-4xl font-bold drop-shadow-md">{String(timeLeft.seconds).padStart(2, '0')}</div>
                      <div className="text-xs md:text-sm mt-1 opacity-90">Seconds</div>
                    </div>
                    <div className="absolute -top-2 -left-2">
                      <Sparkles className="text-yellow-400" size={16} />
                    </div>
                  </div>
                </div>
                
                {/* Progress message based on time remaining */}
                {timeLeft.hours > 12 ? (
                  <p className="mt-6 text-lg text-pink-600 font-medium">The surprise is brewing! ✨</p>
                ) : timeLeft.hours > 6 ? (
                  <p className="mt-6 text-lg text-pink-600 font-medium">Getting closer! The excitement builds! 💖</p>
                ) : timeLeft.hours > 1 ? (
                  <p className="mt-6 text-lg text-pink-600 font-medium">Almost there! Get ready for something special! 🥰</p>
                ) : (
                  <p className="mt-6 text-lg text-pink-600 font-medium">It's almost time! My heart is racing! 💓</p>
                )}
              </div>
            )}

            {/* Floating Hearts */}
            <div className="flex justify-center space-x-2 mt-10">
              {[...Array(6)].map((_, i) => (
                <Heart 
                  key={i} 
                  className="text-pink-500 animate-bounce" 
                  size={30} 
                  style={{ animationDelay: `${i * 200}ms` }} 
                  fill="currentColor"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }
        .animate-float-slow {
          animation: float-slow 5s ease-in-out infinite;
        }
        .animate-fade-in {
          opacity: 0;
          animation: fade-in 0.8s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default Surprise;