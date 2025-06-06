
import { Gift } from "lucide-react";

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 min-h-[70vh] flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-orange-600/20"></div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-10 left-10 w-16 h-16 bg-yellow-300 transform rotate-45 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-12 h-12 bg-green-400 rounded-full animate-bounce"></div>
      <div className="absolute top-1/3 right-10 w-8 h-8 bg-blue-400 transform rotate-12 animate-pulse"></div>
      <div className="absolute bottom-1/3 left-16 w-6 h-6 bg-pink-300 rounded-full animate-bounce"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Reward Banner */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 mb-8 shadow-2xl animate-scale-in">
          <div className="flex items-center justify-center mb-4">
            <Gift className="w-8 h-8 text-purple-600 mr-3" />
            <span className="text-2xl font-bold text-gray-800">REWARDS GIANT</span>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl mb-4">
            <div className="text-4xl md:text-6xl font-black mb-2">£500</div>
            <div className="text-lg">Over £4million in rewards given out so far!</div>
          </div>
          
          <div className="text-gray-600 text-sm">
            Product review opportunities available
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 animate-fade-in drop-shadow-lg">
          PRODUCT REVIEW PROGRAM
        </h1>
        
        <div className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in">
          love earning money?
        </div>
      </div>
    </div>
  );
};

export default Hero;
