
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const CallToAction = () => {
  const handleApplyClick = () => {
    console.log("Apply Now clicked");
    window.open("https://dub.sh/cashjobs", "_self");
  };

  return (
    <div className="bg-white pb-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative">
          {/* Glowing background effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 rounded-full blur-3xl opacity-30 animate-pulse-glow"></div>
          
          <Button 
            onClick={handleApplyClick}
            className="relative bg-gradient-to-r from-gray-900 to-black hover:from-black hover:to-gray-800 text-white font-black text-2xl md:text-3xl px-16 py-8 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-500 animate-pulse-slow border-4 border-white"
            size="lg"
          >
            <Sparkles className="w-6 h-6 mr-3 animate-spin" />
            APPLY NOW!
            <Sparkles className="w-6 h-6 ml-3 animate-spin" />
          </Button>
        </div>
        
        <div className="mt-8 text-gray-600 text-lg animate-fade-in">
          Join thousands of successful applicants earning rewards daily
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
