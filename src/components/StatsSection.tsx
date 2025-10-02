

const StatsSection = () => {
  const stats = [
    { number: "100K+", label: "Active Users" },
    { number: "78K+", label: "Total Projects" },
    { number: "4.9/5", label: "Avg. Rating" }
  ]

  const features = [
    {
      title: "Smart Automation",
      description: "Intelligent workflow automation that learns and adapts to your organization's unique processes and requirements."
    },
    {
      title: "Mobile Compatibility",
      description: "Access your AI governance dashboard from anywhere with our fully responsive mobile and tablet applications."
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-primary-green-dark mb-6 leading-tight font-headline">
              The Best Fit for Your
              <br />
              <span className="text-primary-green">Unique Business Needs</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-paragraph">
              Join thousands of organizations that have transformed their operations with x4m-aOS. 
              Our platform scales with your business, from small teams to enterprise deployments.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-primary-green mb-2 font-headline">{stat.number}</div>
                  <div className="text-sm text-gray-600 font-paragraph">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-primary-green rounded-full mt-2"></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-primary-green-dark mb-2 font-headline">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed font-paragraph">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatsSection
