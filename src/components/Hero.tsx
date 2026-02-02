import ticketmasterLogo from "@/assets/ticketmaster-logo.png";

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 min-h-[50vh] flex flex-col relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-800/20"></div>
      
      {/* Logo at top left */}
      <div className="relative z-10 p-6">
        <img 
          src={ticketmasterLogo} 
          alt="Ticketmaster" 
          className="h-10 md:h-12 object-contain"
        />
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-10 right-10 w-4 h-4 bg-white/20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-6 h-6 bg-white/15 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 left-10 w-3 h-3 bg-white/25 rounded-full animate-pulse"></div>
    </div>
  );
};

export default Hero;
