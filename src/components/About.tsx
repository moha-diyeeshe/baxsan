import { CheckCircle2 } from 'lucide-react'

const values = [
  'Creative excellence in every project',
  'Data-driven marketing strategies',
  'Client-focused collaborative approach',
  'Modern design that converts',
  'On-time delivery, every time',
  'Affordable packages for all businesses',
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-baxsan-bg">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-sm font-semibold text-baxsan-green uppercase tracking-wider mb-3">
            About Baxsan
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-baxsan-text mb-6">
            Your Partner in Digital Success
          </h2>
          <p className="text-baxsan-text-secondary leading-relaxed mb-4">
            Baxsan is a full-service digital agency specializing in marketing,
            design, and branding. We help businesses of all sizes build a strong
            online presence, connect with their audience, and achieve measurable
            growth.
          </p>
          <p className="text-baxsan-text-secondary leading-relaxed mb-8">
            From the Baxsan Data App — a modern telecom platform — to complete
            brand identity systems for major operators, our work speaks for
            itself. We combine creativity with strategy to deliver results that
            matter.
          </p>

          <ul className="space-y-3">
            {values.map((value) => (
              <li key={value} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="text-baxsan-green shrink-0 mt-0.5"
                />
                <span className="text-sm text-baxsan-text">{value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-baxsan-green/5 border border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <img
                src="/logo.png"
                alt="Baxsan"
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="text-xl font-bold text-baxsan-text">BAXSAN</h3>
                <p className="text-sm text-baxsan-text-secondary">
                  Marketing · Design · Brands
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl bg-baxsan-bg">
                <span className="text-sm font-medium text-baxsan-text">
                  Brand Identity
                </span>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-baxsan-green" title="#09A84A" />
                  <div className="w-8 h-8 rounded-full bg-baxsan-blue" title="#29ABE2" />
                  <div className="w-8 h-8 rounded-full bg-baxsan-green-light" title="#39B54A" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-baxsan-green/5 text-center">
                  <p className="text-2xl font-bold text-baxsan-green">98%</p>
                  <p className="text-xs text-baxsan-text-secondary mt-1">
                    Client Satisfaction
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-baxsan-blue/5 text-center">
                  <p className="text-2xl font-bold text-baxsan-blue">24/7</p>
                  <p className="text-xs text-baxsan-text-secondary mt-1">
                    Support Available
                  </p>
                </div>
              </div>

              <p className="text-sm text-baxsan-text-secondary italic text-center pt-2">
                &ldquo;We don&apos;t just design — we build brands that last.&rdquo;
              </p>
            </div>
          </div>

          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-baxsan-green/10 rounded-full blur-xl" />
          <div className="absolute -top-4 -left-4 w-20 h-20 bg-baxsan-blue/10 rounded-full blur-xl" />
        </div>
      </div>
    </section>
  )
}
