

const StepsSection = () => {
  const steps = [
    {
      number: "1",
      title: "Sign Up",
      description: "Create your account and complete the quick onboarding process to get started."
    },
    {
      number: "2", 
      title: "Upload Data",
      description: "Connect your existing systems and upload your organizational data securely."
    },
    {
      number: "3",
      title: "Set Up Flow",
      description: "Configure your AI governance rules and define your organizational truth parameters."
    },
    {
      number: "4",
      title: "Track Data",
      description: "Monitor AI performance, track compliance metrics, and optimize your workflows."
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-green-dark mb-4 font-headline">
            Simple Steps To Get Started
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-paragraph">
            Get up and running with x4m-aOS in just a few minutes. Our streamlined onboarding 
            process makes it easy to start governing your AI systems effectively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-primary-green text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 transform translate-x-8"></div>
                )}
              </div>
              <h3 className="text-xl font-semibold text-primary-green-dark mb-3 font-headline">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed font-paragraph">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StepsSection
