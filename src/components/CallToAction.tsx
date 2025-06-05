
import { Button } from "@/components/ui/button";

const CallToAction = () => {
  const handleApplyClick = () => {
    // This would typically redirect to an application form or external link
    console.log("Apply Now clicked");
    // For demo purposes, we'll show an alert
    alert("Application form would open here!");
  };

  return (
    <div className="bg-gray-50 pb-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Button 
          onClick={handleApplyClick}
          className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl px-12 py-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-pulse-glow"
          size="lg"
        >
          APPLY NOW
        </Button>
        
        <div className="mt-8 text-gray-600">
          <span className="font-semibold">earnly.me</span>
          <span className="mx-2">—</span>
          <span>Private</span>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
