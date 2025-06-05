
import { DollarSign } from "lucide-react";

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-green-500 to-green-600 min-h-[60vh] flex items-center justify-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-green-700/20"></div>
      
      <div className="relative z-10 text-center px-4">
        {/* Logo Circle */}
        <div className="mx-auto w-64 h-64 bg-white rounded-full flex items-center justify-center mb-8 shadow-2xl animate-scale-in">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="bg-green-500 p-2 rounded-lg mr-2">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-black">Cash App</span>
            </div>
            <div className="text-black">
              <div className="text-3xl font-black">BE MY</div>
              <div className="text-3xl font-black">PAYPIG</div>
            </div>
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
