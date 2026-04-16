const steps = [
  {
    number: '01',
    title: 'Create Your Account',
    description:
      'Sign up in seconds with your email or OAuth provider. No credit card required to get started.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    number: '02',
    title: 'Set Up Your Project',
    description:
      'Import your existing project or start fresh. Our guided setup wizard gets you configured in minutes.',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    number: '03',
    title: 'Invite Your Team',
    description:
      'Collaborate with your teammates by inviting them to your workspace. Assign roles and permissions with ease.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    number: '04',
    title: 'Launch & Scale',
    description:
      'Deploy with one click and watch your product grow. Scale automatically as your user base expands.',
    color: 'from-pink-500 to-rose-500',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">How It Works</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900">
            Get started in 4 simple steps
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            From sign-up to launch in under 10 minutes. It really is that simple.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-rose-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex flex-col items-center text-center">
                {/* Number Circle */}
                <div
                  className={`relative z-10 w-24 h-24 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <span className="text-white text-2xl font-extrabold">{step.number}</span>
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute -right-4 top-1/2 -translate-y-1/2 text-gray-300">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="#"
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-lg shadow-blue-200"
          >
            Get Started Now
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
