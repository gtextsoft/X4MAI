

import { Link, BarChart3, CheckCircle, Shield, Zap, Settings } from 'lucide-react'

const UniqueFeaturesSection = () => {
  const features = [
    {
      icon: <Link className="w-6 h-6" />,
      title: "Seamless Integration",
      description: "Connect with 200+ platforms and tools through our robust API and pre-built connectors."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Advanced Reporting",
      description: "Comprehensive audit trails and compliance reports that meet regulatory requirements."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Quality Tracking",
      description: "Real-time monitoring of AI decision quality and automatic drift detection."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      description: "Bank-level security with multi-factor authentication and role-based access controls."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Lightning Fast",
      description: "Optimized performance with sub-second response times and 99.9% uptime guarantee."
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Smart Automation",
      description: "Intelligent workflow automation that adapts to your organization's unique processes."
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-green-dark mb-4 font-headline">
            Unique Features That Make a Difference
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-paragraph">
            Discover the powerful capabilities that set x4m-aOS apart from traditional AI solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-primary-green mb-4" style={{backgroundColor: 'var(--light-green)', opacity: 0.8}}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-primary-green-dark mb-3 font-headline">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed font-paragraph">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default UniqueFeaturesSection
