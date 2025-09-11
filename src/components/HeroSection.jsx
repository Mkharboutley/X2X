import SearchBar from './SearchBar';

export const HeroSection = () => {
  return (
    <div className="relative">
      {/* Background with gradient overlay */}
      <div className="relative h-[600px] rounded-3xl overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Find Your Dream
            <br />
            <span className="text-yellow-400">Property</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-white/90 max-w-2xl">
            Discover luxury properties in prime locations with our premium real estate platform
          </p>

          {/* Search Bar */}
          <SearchBar />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 text-center">
            <div>
              <div className="text-3xl font-bold text-yellow-400">1000+</div>
              <div className="text-white/80">Properties</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-400">500+</div>
              <div className="text-white/80">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-400">50+</div>
              <div className="text-white/80">Locations</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
