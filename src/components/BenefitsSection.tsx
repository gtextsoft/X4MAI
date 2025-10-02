

const BenefitsSection = () => {
  const benefits = [
    {
      title: "Quick Setup",
      description: "Get started in minutes with our intuitive onboarding process and pre-configured governance templates."
    },
    {
      title: "Premium Security",
      description: "Enterprise-grade security with end-to-end encryption and compliance with HIPAA, NIST, and SOC 2 standards."
    },
    {
      title: "User Friendly",
      description: "Intuitive interface designed for both technical and non-technical users with role-based access controls."
    },
    {
      title: "Trusted by 100+ Clients",
      description: "Join leading organizations that rely on x4m-aOS for their AI governance and compliance needs."
    }
  ]

  const tags = ["Analytics", "Reporting", "Automation", "Compliance", "Security", "Integration"]

  return (
    <section id="benefits" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-primary-green-dark mb-6 leading-tight font-headline">
              Unlock A New Era of
              <br />
              <span className="text-primary-green">Operational Excellence</span>
              <br />
              and Innovation
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-paragraph">
              Transform your organization with the world's first Alignment Operating System. 
              Experience AI that works with your team, not against it, ensuring every decision 
              aligns with your organizational truth and compliance requirements.
            </p>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-3 mb-8">
              {tags.map((tag, index) => {
                // Odd positions (1, 3, 5): light green background with dark green text
                // Even positions (0, 2, 4): subtle primary green background with white text
                const isOdd = index % 2 === 1
                const bgColor = isOdd ? 'var(--light-green)' : 'var(--primary-green)'
                const textColor = isOdd ? 'var(--primary-green-dark)' : 'white'
                const opacity = isOdd ? 0.9 : 0.8
                
                return (
                  <span 
                    key={index} 
                    className="px-4 py-2 rounded-full text-sm font-semibold font-section transition-all duration-200 hover:scale-105" 
                    style={{
                      backgroundColor: bgColor,
                      color: textColor,
                      opacity: opacity
                    }}
                  >
                    {tag}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-3 h-3 bg-primary-green rounded-full mt-2"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary-green-dark mb-2 font-headline">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-paragraph">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BenefitsSection
