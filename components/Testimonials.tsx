const testimonials = [
  {
    quote:
      "Nexus completely transformed how our engineering team operates. We ship features twice as fast and spend less time on infrastructure maintenance.",
    name: 'Sarah Chen',
    role: 'CTO at Horizon Labs',
    avatar: 'SC',
    avatarColor: 'from-blue-400 to-blue-600',
    stars: 5,
  },
  {
    quote:
      "The analytics capabilities alone are worth the price. We've uncovered insights we never would have found otherwise, leading to a 40% increase in retention.",
    name: 'Marcus Williams',
    role: 'Head of Product at Velocity',
    avatar: 'MW',
    avatarColor: 'from-purple-400 to-purple-600',
    stars: 5,
  },
  {
    quote:
      "We evaluated 12 platforms before choosing Nexus. The security features and SOC2 compliance made it a clear winner for our enterprise clients.",
    name: 'Priya Sharma',
    role: 'VP Engineering at DataFlow',
    avatar: 'PS',
    avatarColor: 'from-rose-400 to-rose-600',
    stars: 5,
  },
  {
    quote:
      "The onboarding experience was seamless. Our entire team of 50 was up and running within a day. That's unheard of for a platform this powerful.",
    name: 'James Okafor',
    role: 'Founder at BuildStack',
    avatar: 'JO',
    avatarColor: 'from-green-400 to-green-600',
    stars: 5,
  },
  {
    quote:
      "Customer support is exceptional. Any time we have a question, we get a human response within minutes — not days. Nexus genuinely cares.",
    name: 'Elena Torres',
    role: 'Engineering Lead at Pulse',
    avatar: 'ET',
    avatarColor: 'from-orange-400 to-orange-600',
    stars: 5,
  },
  {
    quote:
      "The integrations are chef's kiss. We connected our entire stack in an afternoon — GitHub, Slack, Notion, Jira — everything just works.",
    name: 'Tom Bradley',
    role: 'Dev Ops Lead at Skyframe',
    avatar: 'TB',
    avatarColor: 'from-cyan-400 to-cyan-600',
    stars: 5,
  },
];

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900">
            Loved by thousands of teams
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
            Don't just take our word for it. Here's what our customers have to say.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex space-x-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
