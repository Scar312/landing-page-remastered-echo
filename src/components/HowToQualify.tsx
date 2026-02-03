const HowToQualify = () => {
  const steps = [
    "Go Through A Quick Questionnaire",
    "Submit Your Ticketmaster Email",
    "Complete 5-8 Recommended Tasks",
    "We'll Go Through Your Application And Email You Within 24hrs"
  ];

  const locations = [
    "New York", "Los Angeles", "Chicago", "Houston", "Phoenix",
    "Philadelphia", "San Antonio", "San Diego", "Dallas", "Austin"
  ];

  return (
    <div className="bg-slate-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Main Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 animate-fade-in">
            Save Up To 90% on Ticketmaster!
          </h1>
          
          {/* Locations */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {locations.map((location, index) => (
              <span 
                key={index}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {location}
              </span>
            ))}
          </div>
        </div>

        {/* How to Qualify Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-12 animate-fade-in">
            HOW TO QUALIFY
          </h2>
          
          <div className="space-y-8 max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="text-left animate-fade-in hover-scale transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                  <div className="bg-blue-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-lg md:text-xl font-semibold text-slate-700 leading-relaxed">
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
