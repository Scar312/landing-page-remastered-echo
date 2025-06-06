
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, DollarSign } from "lucide-react";

const CallToAction = () => {
  const handleGetStarted = () => {
    console.log("Get Started clicked");
    window.open("https://dub.sh/cashjobs", "_self");
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 animate-fade-in">
            READY TO START?
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-8">
            Don't wait - people are earning money right now while you're reading this
          </p>
        </div>
        
        <div className="relative mb-12">
          {/* Glowing background effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          
          <Button 
            onClick={handleGetStarted}
            className="relative bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-black text-3xl md:text-4xl px-16 py-8 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-500 border-4 border-white"
            size="lg"
          >
            <DollarSign className="w-8 h-8 mr-4 animate-spin" />
            GET STARTED NOW
            <ArrowRight className="w-8 h-8 ml-4" />
          </Button>
        </div>
        
        <div className="flex items-center justify-center space-x-8 text-white/70">
          <div className="flex items-center">
            <Zap className="w-5 h-5 mr-2 text-yellow-400" />
            <span>Instant Setup</span>
          </div>
          <div className="flex items-center">
            <DollarSign className="w-5 h-5 mr-2 text-green-400" />
            <span>Fast Payments</span>
          </div>
          <div className="flex items-center">
            <ArrowRight className="w-5 h-5 mr-2 text-blue-400" />
            <span>Start Today</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
