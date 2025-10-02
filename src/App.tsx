import './App.css'

// Import all modular components
import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection'
import BenefitsSection from './components/BenefitsSection'
import UniqueFeaturesSection from './components/UniqueFeaturesSection'
import StatsSection from './components/StatsSection'
import StepsSection from './components/StepsSection'
import VideoSection from './components/VideoSection'
import PricingSection from './components/PricingSection'
import TestimonialsSection from './components/TestimonialsSection'
import IntegrationsSection from './components/IntegrationsSection'
import FAQSection from './components/FAQSection'
import WaitlistForm from './components/WaitlistForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <UniqueFeaturesSection />
      <StatsSection />
      <StepsSection />
      <VideoSection />
      <PricingSection />
      <TestimonialsSection />
      <IntegrationsSection />
      <FAQSection />
      
      {/* Final CTA Section */}
      <section id="waitlist" className="py-20 bg-gradient-to-br from-light-green via-white to-light-green" style={{backgroundImage: 'linear-gradient(to bottom right, var(--light-green) 0%, white 50%, var(--light-green) 100%)'}}>
        <div className="max-w-4xl mx-auto px-4 sm:text-center">
          <h2 className="text-4xl font-bold text-primary-green-dark mb-6 font-headline">
            Ready to Transform Your AI Operations?
          </h2>
          <p className="text-xl text-gray-600 mb-12 font-paragraph">
            Join thousands of forward-thinking organizations building the future of governed AI.
          </p>
          <WaitlistForm />
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default App
