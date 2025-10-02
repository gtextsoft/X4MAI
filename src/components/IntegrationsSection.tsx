const IntegrationsSection = () => {
  const platforms = [
    { name: "Google", logo: "🔍" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Slack", logo: "💬" },
    { name: "Microsoft", logo: "🪟" },
    { name: "AWS", logo: "☁️" },
    { name: "Azure", logo: "🔵" },
    { name: "GitHub", logo: "🐙" },
    { name: "Jira", logo: "🎯" },
    { name: "Notion", logo: "📝" },
    { name: "Trello", logo: "📋" },
    { name: "Zapier", logo: "⚡" },
    { name: "HubSpot", logo: "🎯" },
    { name: "Shopify", logo: "🛒" },
    { name: "Stripe", logo: "💳" },
    { name: "Mailchimp", logo: "📧" },
    { name: "Zoom", logo: "📹" }
  ]

  return (
    <section id="integrations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-green-dark mb-4 font-headline">
            Connect with 200+ Platforms
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-paragraph">
            Seamlessly integrate x4m-aOS with your existing tools and workflows. 
            Our robust API and pre-built connectors make integration effortless.
          </p>
        </div>

        {/* Platform Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 mb-12">
          {platforms.map((platform, index) => (
            <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col items-center justify-center">
              <div className="text-2xl mb-2">{platform.logo}</div>
              <div className="text-sm text-gray-600 font-medium font-section">{platform.name}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-600 mb-6 font-paragraph">
            Don't see your platform? We're constantly adding new integrations.
          </p>
          <button className="bg-primary-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-green-dark transition-colors duration-200">
            Request Integration
          </button>
        </div>
      </div>
    </section>
  )
}

export default IntegrationsSection
