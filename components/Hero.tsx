export default function Hero() {
  return (
    <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full opacity-40 blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-100 rounded-full opacity-40 blur-3xl translate-y-1/2 -translate-x-1/3" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            <span>Now in Public Beta — Join 10,000+ teams</span>
          </span>
        </div>

        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
            Build Faster.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Scale Smarter.
            </span>
            <br />
            Grow Together.
          </h1>
          <p className="text-lg sm:text-xl text-gray-500 leading-relaxed mb-10 max-w-2xl mx-auto">
            Nexus is the all-in-one platform that empowers startups and enterprises to build,
            deploy, and scale their products with unmatched speed and reliability.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="#"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-lg shadow-blue-200 hover:shadow-blue-300 text-center"
          >
            Start for Free
          </a>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-8 py-4 rounded-xl text-base border border-gray-200 transition-all duration-200 text-center"
          >
            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Demo
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: '10K+', label: 'Active Teams' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '150+', label: 'Integrations' },
            { value: '4.9★', label: 'Average Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
              <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Hero Image Placeholder */}
        <div className="mt-16 relative">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden max-w-5xl mx-auto">
            <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 mx-4 bg-gray-200 rounded-full h-5" />
            </div>
            <div className="p-8 bg-gradient-to-br from-gray-900 to-gray-800 min-h-64">
              <div className="grid grid-cols-3 gap-4 h-full">
                <div className="col-span-1 space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-gray-700 rounded-lg p-3 flex items-center space-x-2">
                      <div className="w-4 h-4 rounded bg-blue-500 flex-shrink-0" />
                      <div className="h-2 bg-gray-600 rounded flex-1" />
                    </div>
                  ))}
                </div>
                <div className="col-span-2 bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-3 w-24 bg-gray-600 rounded" />
                    <div className="flex space-x-2">
                      <div className="h-6 w-16 bg-blue-600 rounded" />
                      <div className="h-6 w-16 bg-gray-700 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    {[90, 60, 80, 45, 70].map((width, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <div className="h-2 bg-gray-700 rounded w-full">
                          <div
                            className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded"
                            style={{ width: `${width}%` }}
                          />
                        </div>
                        <span className="text-gray-500 text-xs w-8">{width}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
