

import { BarChart3, Upload, Users } from 'lucide-react'

const FeaturesSection = () => {
  const features = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Real-Time Analytics",
      description: "Monitor AI performance with live dashboards and instant insights into system behavior and compliance metrics."
    },
    {
      icon: <Upload className="w-6 h-6" />,
      title: "Content Extending",
      description: "AI that understands context and extends your content intelligently without losing organizational alignment."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Team Collaboration",
      description: "Seamless collaboration with role-based access and steward oversight for every AI decision."
    }
  ]

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-green-dark mb-4 font-headline">
            Customizable Solutions for Every Need
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-paragraph">
            Tailored AI governance solutions that adapt to your organization's unique requirements and compliance standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-primary-green mb-6" style={{backgroundColor: 'var(--light-green)', opacity: 0.8}}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-primary-green-dark mb-4 font-headline">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed font-paragraph">{feature.description}</p>
              
              {/* Dashboard preview */}
              <div className="mt-6 bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-8 bg-primary-green rounded" style={{opacity: 0.3}}></div>
                  <div className="h-8 bg-primary-green-light rounded" style={{opacity: 0.4}}></div>
                  <div className="h-8 bg-accent-green rounded" style={{opacity: 0.5}}></div>
                  <div className="h-8 bg-primary-green rounded" style={{opacity: 0.2}}></div>
                  <div className="h-8 bg-primary-green rounded" style={{opacity: 0.3}}></div>
                  <div className="h-8 bg-primary-green-light rounded" style={{opacity: 0.4}}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
