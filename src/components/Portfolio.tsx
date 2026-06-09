const projects = [
  {
    title: 'Baxsan Data App',
    category: 'Mobile App Design',
    description:
      'Full UI/UX design for a telecom data purchasing app with modern card layouts, operator branding, and seamless payment flows.',
    tags: ['UI/UX', 'Mobile', 'Fintech'],
    gradient: 'from-baxsan-green to-baxsan-green-dark',
  },
  {
    title: 'Telecom Brand Identity',
    category: 'Branding',
    description:
      'Complete brand packages for major telecom operators including logos, color systems, and marketing collateral.',
    tags: ['Branding', 'Logo', 'Identity'],
    gradient: 'from-baxsan-blue to-baxsan-blue-bright',
  },
  {
    title: 'Digital Campaign Suite',
    category: 'Marketing',
    description:
      'Multi-channel digital marketing campaigns with social media creatives, ad banners, and promotional materials.',
    tags: ['Marketing', 'Social Media', 'Ads'],
    gradient: 'from-baxsan-green-light to-baxsan-green',
  },
  {
    title: 'E-Commerce Platform',
    category: 'Web Design',
    description:
      'Modern e-commerce website design with product showcases, shopping cart integration, and conversion-focused layouts.',
    tags: ['Web', 'E-Commerce', 'UI Design'],
    gradient: 'from-baxsan-blue-bright to-baxsan-blue',
  },
]

export default function Portfolio() {
  return (
    <section id="work" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
          <div>
            <p className="text-sm font-semibold text-baxsan-green uppercase tracking-wider mb-3">
              Our Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-baxsan-text">
              Featured Projects
            </h2>
          </div>
          <p className="text-baxsan-text-secondary max-w-md text-sm leading-relaxed">
            A selection of our recent work across digital marketing, design,
            and branding for clients in telecom, fintech, and e-commerce.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card-hover group rounded-2xl overflow-hidden border border-gray-100 bg-white"
            >
              <div
                className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-4 right-4 w-32 h-32 border-2 border-white/30 rounded-full" />
                  <div className="absolute bottom-4 left-4 w-20 h-20 border-2 border-white/20 rounded-full" />
                </div>
                <img
                  src="/logo.png"
                  alt=""
                  className="w-20 h-20 object-contain opacity-90 group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold text-baxsan-green uppercase tracking-wider mb-1">
                  {project.category}
                </p>
                <h3 className="text-xl font-bold text-baxsan-text mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-baxsan-text-secondary leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-baxsan-bg text-xs font-medium text-baxsan-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
