
import { CheckCircle } from "lucide-react";

const HowToQualify = () => {
  const steps = [
    'Click "APPLY NOW" Below.',
    "Enter your email and basic info.",
    "complete 3/5 recommended deals and claim rewards.",
    "We'll send an email after going through your application."
  ];

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Main Message */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-8 animate-fade-in">
            HELP US SERVE ALL BETTER BY JOINING OUR TEAM!
          </h1>
        </div>

        {/* How to Qualify Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-12 animate-fade-in">
            STEPS TO QUALIFY:
          </h2>
          
          <div className="max-w-3xl mx-auto bg-gray-50 rounded-3xl p-8 border-4 border-gray-800 shadow-lg">
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-4 text-left animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-gray-800 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-lg md:text-xl font-semibold text-gray-800 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToQualify;
