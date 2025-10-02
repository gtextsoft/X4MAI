

const HeroSection = () => {
  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-primary overflow-hidden" style={{backgroundColor: 'var(--bg-secondary)'}}>
      {/* Grid pattern background - subtle noise */}
      <div className="absolute inset-0" style={{backgroundImage: 'linear-gradient(var(--primary-green) 1px, transparent 1px), linear-gradient(90deg, var(--primary-green) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.04}}></div>

      {/* Dot pattern background - subtle noise */}
      <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, var(--primary-green) 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.04}}></div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0" style={{backgroundImage: 'linear-gradient(to bottom, transparent 0%, transparent 50%, var(--light-green) 0.1)'}}></div>
      
      {/* Corner gradients - subtle atmospheric layer */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px]" style={{backgroundImage: 'linear-gradient(to bottom left, var(--primary-green) 0%, transparent 60%, transparent 100%)', opacity: 0.08}}></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px]" style={{backgroundImage: 'linear-gradient(to top right, var(--primary-green) 0%, transparent 60%, transparent 100%)', opacity: 0.08}}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18 sm:py-24">
        <div className="grid grid-cols-1 items-center justify-center justify-items-center sm:text-center">
          {/* Welcome Message */}
          <div className="mb-8">
            <p className="text-[12px] sm:text-sm text-center bg-white border border-primary-green rounded-full px-4 py-2 bg-light-green font-semibold text-primary-green uppercase tracking-wider">
              WELCOME TO X4M-AOS - POWERING YOUR AI TRANSFORMATION
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="!text-4xl sm:text-6xl max-w-4xl md:text-7xl lg:text-8xl font-semibold mb-8 leading-tight tracking-tight font-headline" style={{color: 'var(--primary-green-black)'}}>
            End AI Chaos. Ensure Every Decision is Aligned, Auditable, and True.
          </h1>

          {/* Subheadline */}
          <p className="text-xl font-medium sm:text-2xl mb-16 max-w-4xl mx-auto leading-relaxed font-paragraph" style={{color: '#6b7280'}}>
            The first Alignment OS for municipalities, enterprises, and
            compliance-driven sectors.
          </p>

          {/* Primary CTA Button */}
          <div className="mb-20">
            <button
              onClick={scrollToWaitlist}
              className="px-16 py-6 rounded-2xl text-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
              style={{
                backgroundColor: 'var(--primary-green-darker)',
                border: '1px solid var(--primary-green-dark)'
              }}
              // onMouseEnter={(e) => {
              //   e.target.style.backgroundColor = 'var(--primary-green-dark)';
              // }}
              // onMouseLeave={(e) => {
              //   e.target.style.backgroundColor = 'var(--primary-green-darker)';
              // }}
            >
              Join the Waitlist for Governed AI
            </button>
          </div>

          {/* Features List */}
          <div className="mb-8">
            <div className="flex flex-wrap justify-center items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-green rounded-full"></div>
                <span className="text-sm font-semibold uppercase tracking-wider font-section" style={{color: 'var(--primary-green-light)'}}>
                  Real-time Analytics
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-green rounded-full"></div>
                <span className="text-sm font-semibold uppercase tracking-wider font-section" style={{color: 'var(--primary-green-light)'}}>
                  Seamless Integrations
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-green rounded-full"></div>
                <span className="text-sm font-semibold uppercase tracking-wider font-section" style={{color: 'var(--primary-green-light)'}}>
                  Enterprise-grade Security
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corner decorative elements */}
      <div className="absolute top-8 left-8 w-12 h-12 border border-primary-green rounded-lg flex items-center justify-center opacity-25 sm:opacity-100">
        <div className="w-3 h-3 bg-accent-green rounded-full"></div>
      </div>
      <div className="absolute top-8 right-8 w-12 h-12 border border-primary-green rounded-lg flex items-center justify-center opacity-25 sm:opacity-100">
        <div className="w-3 h-3 bg-primary-green rounded-full"></div>
      </div>
      <div className="absolute bottom-8 left-8 w-12 h-12 border border-primary-green rounded-lg flex items-center justify-center opacity-25 sm:opacity-100">
        <div className="w-3 h-3 bg-primary-green rounded-full"></div>
      </div>
      <div className="absolute bottom-8 right-8 w-12 h-12 border border-primary-green rounded-lg flex items-center justify-center opacity-25 sm:opacity-100">
        <div className="w-3 h-3 bg-accent-green rounded-full"></div>
      </div>
    </section>
  );
};

export default HeroSection;
