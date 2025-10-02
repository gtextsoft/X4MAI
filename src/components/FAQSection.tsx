import { useState } from 'react'

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: "How can I track my subscription?",
      answer: "You can track your subscription through the dashboard in your account settings. We provide detailed usage analytics, billing history, and upcoming renewal dates. You'll also receive email notifications before any changes to your subscription."
    },
    {
      question: "What is AI drift detection?",
      answer: "AI drift detection is our proprietary technology that monitors when your AI systems start behaving differently from their intended design. It automatically flags changes in decision patterns, accuracy, or compliance that could indicate the AI is 'drifting' from its original parameters."
    },
    {
      question: "How does steward oversight work?",
      answer: "Steward oversight ensures that every AI decision is reviewed by a human expert before being implemented. Our system routes critical decisions to designated stewards who can approve, modify, or reject AI recommendations based on organizational policies and compliance requirements."
    },
    {
      question: "Is my data secure and compliant?",
      answer: "Yes, we maintain enterprise-grade security with end-to-end encryption, SOC 2 compliance, and adherence to HIPAA and NIST frameworks. All data is encrypted in transit and at rest, with regular security audits and compliance reporting available."
    },
    {
      question: "Can I integrate with my existing systems?",
      answer: "Absolutely! We offer 200+ pre-built integrations and a robust API for custom connections. Our platform is designed to work seamlessly with your existing tech stack, including CRM systems, databases, and workflow tools."
    },
    {
      question: "What happens if I need to scale up?",
      answer: "Our platform is designed to scale with your organization. You can upgrade your plan at any time, and we offer custom enterprise solutions for large-scale deployments. Our team provides dedicated support for scaling implementations."
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-green-dark mb-4 font-headline">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 font-paragraph">
            Get answers to common questions about x4m-aOS and AI governance.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="grid gap-4  bg-white border border-gray-200 rounded-lg">
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-semibold text-primary-green-dark font-headline">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-primary-green transform transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed font-paragraph">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
