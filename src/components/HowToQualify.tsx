
import { CheckCircle, Clock, Smartphone, CreditCard } from "lucide-react";

const HowToQualify = () => {
  const steps = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Sign Up Instantly",
      description: "Create your account in under 2 minutes with just your email"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Complete Simple Tasks",
      description: "Easy online tasks that anyone can do from their phone"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Work Your Schedule",
      description: "Work whenever you want, as much or as little as you like"
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Get Paid Fast",
      description: "Instant payments directly to your account"
    }
  ];

  return (
    <div className="bg-gray-50 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main message */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-gray-800 mb-8 animate-fade-in">
            START EARNING TODAY
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Join the easiest way to make money online. No skills required, just your time.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-green-600">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Success stats */}
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-green-500 mb-2">50,000+</div>
              <div className="text-gray-600">Active Members</div>
            </div>
            <div>
              <div className="text-4xl font-black text-blue-500 mb-2">$2M+</div>
              <div className="text-gray-600">Paid Out This Month</div>
            </div>
            <div>
              <div className="text-4xl font-black text-purple-500 mb-2">4.9/5</div>
              <div className="text-gray-600">User Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToQualify;
