
import { DollarSign, Zap, TrendingUp } from "lucide-react";

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Floating money icons */}
      <div className="absolute top-20 left-20 w-12 h-12 text-yellow-300 animate-bounce">
        <DollarSign className="w-full h-full" />
      </div>
      <div className="absolute bottom-32 right-16 w-10 h-10 text-green-300 animate-pulse">
        <TrendingUp className="w-full h-full" />
      </div>
      <div className="absolute top-1/3 right-20 w-8 h-8 text-yellow-400 animate-bounce">
        <Zap className="w-full h-full" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Main cash app card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 mb-8 shadow-2xl animate-scale-in">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-green-500 p-4 rounded-full mr-4">
              <DollarSign className="w-12 h-12 text-white" />
            </div>
            <span className="text-4xl font-black text-gray-800">CASH JOBS</span>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-8 rounded-2xl mb-6">
            <div className="text-6xl md:text-8xl font-black mb-4">$500+</div>
            <div className="text-xl md:text-2xl">Earn Daily with Simple Tasks</div>
          </div>
          
          <div className="text-gray-600 text-lg">
            No experience required • Work from anywhere • Get paid instantly
          </div>
        </div>

        {/* Main title */}
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 animate-fade-in drop-shadow-2xl">
          MAKE MONEY NOW
        </h1>
        
        <div className="text-2xl md:text-3xl text-white/90 mb-8 animate-fade-in">
          Join thousands earning cash daily
        </div>
      </div>
    </div>
  );
};

export default Hero;
