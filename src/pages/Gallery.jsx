import React, { useState, useEffect, useRef } from 'react';
import { Heart, Camera, Sparkles, Star } from 'lucide-react';
import ZiyaJaaniGibhili from "../assets/Ziya-jaani-ghibli.jpg";
import JanhaviWithRose from "../assets/janhavi-with-rose.jpg";
import ZiyaJanhaviMovie from "../assets/ziya-janhavi-movie.jpg";
import JanhaviInTaljai from "../assets/janhavi-in-taljai.jpg";

const Gallery = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const [activeHover, setActiveHover] = useState(null);
  const containerRef = useRef(null);

  const memoryItems = [
    { 
      id: 1, 
      src: ZiyaJaaniGibhili,
      side: 'left',
      title: "Eid Smiles at Dmart",
      text: "Not The first Selfiee... but Most Beautiful one..... That day on Eid, I actually had no one around me... but then I had you.... And just like that, what could have been an empty day turned into one of my favorite memories.....",
      gradientFrom: "from-pink-400",
      gradientTo: "to-rose-500",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200"
    },
    { 
      id: 2, 
      src:JanhaviWithRose,
      side: 'right',
      title: "Narazgi ka foooool",
      text: "And here's my \"Narazgi ka fool\", You get upset at the smallest things.... and yes... often because of me... but the most beautiful part is that your heart is just as soft as a tiny flower... a silly joke, or even one smile is enough to bring your light back. No matter the storm.... it doesn’t take much to see your sunshine again, and I am here, ready to be that little reason for your smile",
      gradientFrom: "from-orange-400",
      gradientTo: "to-amber-500",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200"
    },
    { 
      id: 3, 
      src:ZiyaJanhaviMovie,
      side: 'left',
      title: "First Movie \"Date\"",
      text: "The Day... I can't forget... \n I had the best time sitting next to you, laughing and enjoying the little moments....  Always Thankful for making me special every single time and without a reason.",
      gradientFrom: "from-yellow-400",
      gradientTo: "to-orange-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200"
    },
    { 
      id: 4, 
      src:JanhaviInTaljai,
      side: 'right',
      title: "Still most favv ❤️",
      text: "Ahhh... The Taljai day... We Both can't forget this.... now looking back I feel it was an adventurous day... But that day has given the most beautiful thing... this picture... ",
      gradientFrom: "from-rose-400",
      gradientTo: "to-pink-500",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.dataset.id);
            setVisibleItems(prev => [...new Set([...prev, id])]);
          }
        });
      },
      { threshold: 0.3, rootMargin: '50px' }
    );

    const elements = document.querySelectorAll('[data-scroll-item]');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const PhotoComponent = ({ item, index }) => (
    <div 
      className="relative group cursor-pointer"
      onMouseEnter={() => setActiveHover(item.id)}
      onMouseLeave={() => setActiveHover(null)}
    >
      <div className={`bg-gradient-to-br ${item.gradientFrom} ${item.gradientTo} rounded-3xl shadow-lg overflow-hidden aspect-square flex items-center justify-center relative border-2 border-white transition-all duration-500 ${activeHover === item.id ? 'scale-105 shadow-xl' : ''}`}>
        {/* Actual image display */}
        <img 
          src={item.src} 
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Floating hearts */}
        <div className="absolute top-4 left-4 opacity-80 z-10">
          <Heart className="text-white animate-pulse" size={24} fill="currentColor" />
        </div>
        <div className="absolute bottom-4 right-4 opacity-60 z-10">
          <Heart className="text-white animate-pulse" size={20} fill="currentColor" style={{animationDelay: '1s'}} />
        </div>
        
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-3xl z-5"></div>
        
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-5"></div>
        
        {/* Title overlay on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
          <h3 className="text-white text-xl font-bold">{item.title}</h3>
        </div>
      </div>
    </div>
  );

  const TextComponent = ({ item }) => (
    <div className="flex flex-col justify-center h-full relative">
      <div className="space-y-6 relative z-10">
        <h2 className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${item.gradientFrom} ${item.gradientTo} bg-clip-text text-transparent leading-tight`}>
          {item.title}
        </h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed text-lg md:text-xl font-light">
            {item.text}
          </p>
        </div>
        
        {/* Decorative elements */}
        <div className="flex items-center space-x-3 pt-4">
          <Heart className={`${item.gradientFrom.replace('from-', 'text-')} animate-pulse`} size={24} fill="currentColor" />
          <div className={`h-1 w-16 bg-gradient-to-r ${item.gradientFrom} ${item.gradientTo} rounded-full`}></div>
          <Heart className={`${item.gradientFrom.replace('from-', 'text-')} animate-pulse`} size={20} fill="currentColor" style={{animationDelay: '0.5s'}} />
        </div>
      </div>
      
      {/* Background effect */}
      <div className={`absolute -inset-8 ${item.bgColor} opacity-50 rounded-3xl -z-10`}></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-rose-50 to-amber-50 text-gray-800 relative overflow-hidden" ref={containerRef}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-pink-300/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="text-center py-24 px-4 relative z-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-200/30 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-200/30 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light mb-8">
          Every moment with you writes another page in the most beautiful story ever told
        </p>
        
        <div className="absolute top-10 left-10 opacity-20">
          <Heart className="text-pink-400 animate-pulse" size={60} fill="currentColor" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-20">
          <Heart className="text-purple-400 animate-pulse" size={40} fill="currentColor" style={{animationDelay: '1s'}} />
        </div>
        
        {/* Animated scroll indicator */}
        <div className="mt-16 animate-bounce">
          <div className="w-8 h-12 border-4 border-gray-400/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-500/60 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </div>

      {/* Story Items */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-20 pb-20">
        {memoryItems.map((item, index) => (
          <div
            key={item.id}
            data-id={item.id}
            data-scroll-item
            className={`grid md:grid-cols-2 gap-16 md:gap-24 items-center py-20 md:py-32 transform transition-all duration-1000 ${
              visibleItems.includes(item.id) 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-20'
            }`}
          >
            {item.side === 'left' ? (
              <>
                <div className={`transform transition-all duration-1000 delay-200 ${
                  visibleItems.includes(item.id) 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-20'
                }`}>
                  <PhotoComponent item={item} index={index} />
                </div>
                <div className={`transform transition-all duration-1000 delay-400 ${
                  visibleItems.includes(item.id) 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 translate-x-20'
                }`}>
                  <TextComponent item={item} />
                </div>
              </>
            ) : (
              <>
                <div className={`md:order-2 transform transition-all duration-1000 delay-200 ${
                  visibleItems.includes(item.id) 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 translate-x-20'
                }`}>
                  <PhotoComponent item={item} index={index} />
                </div>
                <div className={`md:order-1 transform transition-all duration-1000 delay-400 ${
                  visibleItems.includes(item.id) 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-20'
                }`}>
                  <TextComponent item={item} />
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center py-24 px-4 relative z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent"></div>
        
        <div className="max-w-2xl mx-auto relative">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-pink-200/30 rounded-full filter blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-200/30 rounded-full filter blur-3xl"></div>
          
          <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-8 relative">
            Forever & Always
            <Star className="absolute -top-4 -right-6 text-yellow-500 animate-pulse" size={28} fill="currentColor" />
          </h3>
          {/* <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-light mb-10 relative z-10">
            This is just the beginning of our story. I can't wait to create countless more beautiful memories with you.
          </p> */}
          <div className="flex justify-center space-x-3 mt-12">
            {[...Array(9)].map((_, i) => (
              <Heart 
                key={i} 
                className="text-pink-400 animate-float" 
                size={28} 
                fill="currentColor"
                style={{
                  animationDelay: `${i * 200}ms`
                }} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(15px); opacity: 0; }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-scroll { animation: scroll 1.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Gallery;