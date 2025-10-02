
const TestimonialsSection = () => {
  const mainTestimonial = {
    name: "Sarah Johnson",
    role: "CTO, TechCorp",
    company: "TechCorp",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    quote: "This platform has streamlined our AI governance processes completely. We've reduced compliance overhead by 60% while improving our AI decision quality. It's been a game-changer for our organization."
  }

  const testimonials = [
    {
      name: "Michael Chen",
      role: "Head of AI",
      company: "DataFlow Inc",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      quote: "The drift detection feature alone has saved us thousands of hours in manual monitoring."
    },
    {
      name: "Emily Rodriguez",
      role: "Compliance Director",
      company: "HealthTech Solutions",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      quote: "Finally, an AI system that actually understands our compliance requirements."
    },
    {
      name: "David Park",
      role: "VP Engineering",
      company: "InnovateLab",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      quote: "The integration was seamless and the results were immediate. Highly recommended."
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-green-dark mb-4 font-headline">
            See What Our Clients Are Saying
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-paragraph">
            Join thousands of satisfied customers who have transformed their AI operations with x4m-aOS.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-12">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
            <div className="flex-shrink-0">
              <img
                src={mainTestimonial.image}
                alt={mainTestimonial.name}
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <blockquote className="text-xl text-gray-700 leading-relaxed mb-6 font-paragraph">
                "{mainTestimonial.quote}"
              </blockquote>
              <div>
                <div className="font-semibold text-primary-green-dark font-headline">{mainTestimonial.name}</div>
                <div className="text-gray-600 font-paragraph">{mainTestimonial.role}, {mainTestimonial.company}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Smaller Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-primary-green-dark font-headline">{testimonial.name}</div>
                  <div className="text-sm text-gray-600 font-paragraph">{testimonial.role}</div>
                </div>
              </div>
              <blockquote className="text-gray-700 leading-relaxed font-paragraph">
                "{testimonial.quote}"
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
