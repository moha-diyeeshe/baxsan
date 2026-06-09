import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero-gradient min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-baxsan-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-baxsan-blue/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-baxsan-green/10 text-baxsan-green text-sm font-medium mb-6">
            <Sparkles size={16} />
            Digital Marketing & Branding Agency
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-baxsan-text mb-6">
            Powering Your{' '}
            <span className="gradient-text">Digital Life.</span>
          </h1>

          <p className="text-lg text-baxsan-text-secondary leading-relaxed mb-8 max-w-lg">
            Baxsan helps businesses grow through strategic digital marketing,
            stunning design, and powerful brand identity. We turn ideas into
            impact.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-baxsan-green text-white font-semibold hover:bg-baxsan-green-dark transition-all shadow-lg shadow-baxsan-green/25 hover:shadow-xl hover:shadow-baxsan-green/30"
            >
              Start a Project
              <ArrowRight size={18} />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-baxsan-muted text-baxsan-text font-semibold hover:border-baxsan-green hover:text-baxsan-green transition-colors"
            >
              View Our Work
            </a>
          </div>

          <div className="flex items-center gap-8 mt-12 pt-8 border-t border-gray-200">
            <div>
              <p className="text-3xl font-bold text-baxsan-green">50+</p>
              <p className="text-sm text-baxsan-text-secondary">Projects Delivered</p>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div>
              <p className="text-3xl font-bold text-baxsan-blue">30+</p>
              <p className="text-sm text-baxsan-text-secondary">Happy Clients</p>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div>
              <p className="text-3xl font-bold text-baxsan-green-light">5+</p>
              <p className="text-sm text-baxsan-text-secondary">Years Experience</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-baxsan-green/20 to-baxsan-blue/20 rounded-full blur-2xl scale-110" />
            <img
              src="/logo.png"
              alt="Baxsan Logo"
              className="relative w-72 h-72 sm:w-80 sm:h-80 object-contain animate-float drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
