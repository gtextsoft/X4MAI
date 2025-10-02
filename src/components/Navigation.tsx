import { Menu, X } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-primary-green rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">X</span>
              </div>
              <span className="ml-3 text-xl font-bold text-primary-green-dark">
                x4m-aOS
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="#features"
                className="!text-gray-600 hover:!text-primary-green hover:translate-y-[-2px] hover:border-b-2 hover:border-primary-green px-3 py-[2px] text-sm font-medium transition-all duration-300 font-paragraph relative"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="!text-gray-600 hover:!text-primary-green hover:translate-y-[-2px] hover:border-b-2 hover:border-primary-green px-3 py-[2px] text-sm font-medium transition-all duration-300 font-paragraph relative"
              >
                Pricing
              </a>
              <a
                href="#benefits"
                className="!text-gray-600 hover:!text-primary-green hover:translate-y-[-2px] hover:border-b-2 hover:border-primary-green px-3 py-[2px] text-sm font-medium transition-all duration-300 font-paragraph relative"
              >
                About
              </a>
              <a
                href="#integrations"
                className="!text-gray-600 hover:!text-primary-green hover:translate-y-[-2px] hover:border-b-2 hover:border-primary-green px-3 py-[2px] text-sm font-medium transition-all duration-300 font-paragraph relative"
              >
                Comparison
              </a>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="bg-primary-green text-white hover:!border-gray-600 hover:bg-primary-green-dark hover:scale-105 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 font-paragraph">
              Join Waitlist
            </button>
            <button className="text-gray-600 hover:text-primary-green hover:bg-light-green hover:!border-gray-600 hover:scale-105 px-4 py-2 text-sm font-medium transition-all duration-300 border border-primary-green rounded-lg font-paragraph">
              Contact Us
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-primary-green hover:scale-110 p-2 transition-all duration-300">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
