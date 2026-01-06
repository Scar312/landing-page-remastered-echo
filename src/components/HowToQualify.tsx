
import { Circle } from "lucide-react";

const HowToQualify = () => {
  const steps = [
    "Go Through A Quick Questionnaire",
    "Submit Your Email And $Cashtag",
    "Complete 5-8 Recommended Tasks",
    "We'll Go Through Your Application And Email You Within 24hrs"
  ];

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Main Title */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-black mb-8 animate-fade-in">
            FIND YOUR PAYPIG
          </h1>
          <div className="flex items-center justify-center text-gray-600 text-lg">
            <Circle className="w-5 h-5 mr-2 fill-gray-400" />
            <span>UK, USA, CA and AU</span>
          </div>
        </div>

        {/* How to Qualify Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-12 animate-fade-in">
            HOW TO QUALIFY
          </h2>
          
          <div className="space-y-8 max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="text-left animate-fade-in hover-scale transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-green-500 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-lg md:text-xl font-semibold text-gray-800 leading-relaxed">
                    {step}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToQualify;
