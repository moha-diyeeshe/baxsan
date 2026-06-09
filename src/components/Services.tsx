import {
  Megaphone,
  Palette,
  MonitorSmartphone,
  PenTool,
  BarChart3,
  ShoppingCart,
} from 'lucide-react'

const services = [
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description:
      'Social media campaigns, SEO, content strategy, and paid advertising that drive real results and grow your audience.',
    color: 'bg-baxsan-green/10 text-baxsan-green',
  },
  {
    icon: Palette,
    title: 'Brand Design',
    description:
      'Logo design, brand guidelines, visual identity systems, and packaging that make your business unforgettable.',
    color: 'bg-baxsan-blue/10 text-baxsan-blue',
  },
  {
    icon: MonitorSmartphone,
    title: 'Web & App Design',
    description:
      'Modern, responsive websites and mobile app UI/UX design that deliver seamless digital experiences.',
    color: 'bg-baxsan-green-light/10 text-baxsan-green-light',
  },
  {
    icon: PenTool,
    title: 'Graphic Design',
    description:
      'Flyers, banners, social media graphics, and print materials crafted with precision and creativity.',
    color: 'bg-baxsan-blue-bright/10 text-baxsan-blue-bright',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Strategy',
    description:
      'Data-driven insights, market research, and growth strategies to help you make smarter business decisions.',
    color: 'bg-baxsan-green/10 text-baxsan-green',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description:
      'Online store setup, product branding, and digital commerce strategies to boost your sales.',
    color: 'bg-baxsan-blue/10 text-baxsan-blue',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-baxsan-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-baxsan-green uppercase tracking-wider mb-3">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-baxsan-text mb-4">
            Services That Drive Growth
          </h2>
          <p className="text-baxsan-text-secondary leading-relaxed">
            From marketing strategy to brand identity, we offer end-to-end
            digital solutions tailored to your business goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="card-hover bg-white rounded-2xl p-8 border border-gray-100"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${service.color} mb-5`}
              >
                <service.icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-baxsan-text mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-baxsan-text-secondary leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
