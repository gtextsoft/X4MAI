import { useState } from 'react'

const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: "Basic Plan",
      price: { monthly: 19, yearly: 190 },
      description: "Perfect for small teams getting started with AI governance",
      features: [
        "Up to 5 team members",
        "Basic AI monitoring",
        "Standard compliance reports",
        "Email support",
        "Basic integrations"
      ],
      buttonText: "Get Started",
      buttonStyle: "bg-white text-primary-green-dark border-2 border-primary-green hover:bg-light-green",
      popular: false
    },
    {
      name: "Pro Plan",
      price: { monthly: 49, yearly: 490 },
      description: "Ideal for growing organizations with advanced needs",
      features: [
        "Up to 25 team members",
        "Advanced AI monitoring",
        "Real-time drift detection",
        "Priority support",
        "Advanced integrations",
        "Custom workflows",
        "Audit logging"
      ],
      buttonText: "Get Started",
      buttonStyle: "bg-primary-green text-white hover:bg-primary-green-dark",
      popular: true
    },
    {
      name: "Enterprise Plan",
      price: { monthly: 99, yearly: 990 },
      description: "For large organizations with complex requirements",
      features: [
        "Unlimited team members",
        "Enterprise AI monitoring",
        "Custom compliance frameworks",
        "24/7 dedicated support",
        "All integrations",
        "Custom workflows",
        "Full audit trails",
        "Steward oversight",
        "SLA guarantee"
      ],
      buttonText: "Contact Sales",
      buttonStyle: "bg-white text-primary-green-dark border-2 border-primary-green hover:bg-light-green",
      popular: false
    }
  ]

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-green-dark mb-4 font-headline">
            Choose the Best Plan for Your Business
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-paragraph">
            Flexible pricing options designed to scale with your organization's AI governance needs.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-lg p-1 shadow-sm border border-gray-200">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                !isYearly ? 'bg-primary-green text-white' : 'text-gray-600 hover:text-primary-green'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                isYearly ? 'bg-primary-green text-white' : 'text-gray-600 hover:text-primary-green'
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`bg-white rounded-xl p-8 shadow-lg border border-gray-100 relative ${
              plan.popular ? 'ring-2 ring-primary-green' : ''
            }`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-green text-white px-4 py-1 rounded-full text-sm font-medium">
                    Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-primary-green-dark mb-2 font-headline">{plan.name}</h3>
                <p className="text-gray-600 mb-4 font-paragraph">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-primary-green font-headline">
                    ${isYearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="text-gray-600 ml-1">
                    /{isYearly ? 'year' : 'month'}
                  </span>
                </div>
                {isYearly && (
                  <p className="text-sm text-primary-green mt-2">Save 20% with yearly billing</p>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg className="w-5 h-5 text-primary-green mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600 font-paragraph">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${plan.buttonStyle}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingSection
