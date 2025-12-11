
import { DollarSign, Snowflake } from "lucide-react";

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-red-600 via-red-700 to-green-700 min-h-[60vh] flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-green-600/20"></div>
      
      {/* Snowflakes */}
      <Snowflake className="absolute top-8 left-[10%] w-6 h-6 text-white/40 animate-pulse" />
      <Snowflake className="absolute top-16 right-[15%] w-8 h-8 text-white/30 animate-pulse" />
      <Snowflake className="absolute bottom-24 left-[20%] w-5 h-5 text-white/35 animate-pulse" />
      <Snowflake className="absolute top-1/3 left-[5%] w-4 h-4 text-white/25 animate-pulse" />
      <Snowflake className="absolute bottom-16 right-[10%] w-7 h-7 text-white/30 animate-pulse" />
      <Snowflake className="absolute top-20 left-[40%] w-5 h-5 text-white/20 animate-pulse" />
      
      <div className="relative z-10 text-center px-4">
        {/* Logo Circle */}
        <div className="mx-auto w-64 h-64 bg-white rounded-full flex items-center justify-center mb-8 shadow-2xl animate-scale-in border-4 border-red-500">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="bg-red-500 p-2 rounded-lg mr-2">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-black">Cash App</span>
            </div>
            <div className="text-black">
              <div className="text-3xl font-black">BE MY</div>
              <div className="text-3xl font-black">PAYPIG</div>
            </div>
            <div className="text-red-600 font-bold text-sm mt-2">🎄 Holiday Special 🎄</div>
          </div>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-10 left-10 w-4 h-4 bg-white/20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-6 h-6 bg-white/15 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-3 h-3 bg-white/25 rounded-full animate-pulse"></div>
    </div>
  );
};

export default Hero;
