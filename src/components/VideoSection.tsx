const VideoSection = () => {
  const industries = [
    { icon: "🏢", name: "Enterprise" },
    { icon: "🛒", name: "E-commerce" },
    { icon: "⚙️", name: "Manufacturing" },
    { icon: "👥", name: "Healthcare" },
    { icon: "📊", name: "Finance" },
    { icon: "📚", name: "Education" }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-green-dark mb-4 font-headline">
            Optimized to Serve Every Use Case Across Industries
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-paragraph">
            From healthcare to finance, x4m-aOS adapts to your industry's unique compliance 
            requirements and operational needs.
          </p>
        </div>

        {/* Industry Icons */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {industries.map((industry, index) => (
            <div key={index} className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="text-3xl mb-2">{industry.icon}</div>
              <div className="text-sm font-medium text-primary-green-dark font-section">{industry.name}</div>
            </div>
          ))}
        </div>

        {/* Video Placeholder */}
        <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
          <div className="aspect-video bg-gradient-to-br from-primary-green to-primary-green-light flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2 font-headline">See x4m-aOS in Action</h3>
              <p className="text-lg opacity-90 font-paragraph">Watch how organizations are transforming their AI operations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VideoSection
