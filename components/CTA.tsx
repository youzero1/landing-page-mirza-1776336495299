export default function CTA() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative element */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
          Ready to supercharge
          <br />
          your team's productivity?
        </h2>
        <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Join over 10,000 teams already using Nexus to build faster, collaborate better,
          and scale with confidence. Start your free trial today — no credit card required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="w-full sm:w-auto bg-white text-blue-700 hover:bg-blue-50 font-bold px-10 py-4 rounded-xl text-base transition-all duration-200 shadow-lg text-center"
          >
            Start Free Trial
          </a>
          <a
            href="#"
            className="w-full sm:w-auto border-2 border-white/40 hover:border-white/70 text-white font-semibold px-10 py-4 rounded-xl text-base transition-all duration-200 text-center"
          >
            Talk to Sales
          </a>
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          {[
            'SOC2 Type II Certified',
            'GDPR Compliant',
            '99.9% Uptime SLA',
            '24/7 Support',
          ].map((badge) => (
            <div key={badge} className="flex items-center space-x-2 text-blue-100">
              <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm font-medium">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
