import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-baxsan-green uppercase tracking-wider mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-baxsan-text mb-4">
            Let&apos;s Build Something Great
          </h2>
          <p className="text-baxsan-text-secondary leading-relaxed">
            Ready to grow your brand? Tell us about your project and we&apos;ll
            get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-baxsan-bg">
              <div className="w-10 h-10 rounded-xl bg-baxsan-green/10 flex items-center justify-center shrink-0">
                <Mail size={20} className="text-baxsan-green" />
              </div>
              <div>
                <p className="font-semibold text-baxsan-text text-sm">Email</p>
                <p className="text-sm text-baxsan-text-secondary">
                  hello@baxsan.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-baxsan-bg">
              <div className="w-10 h-10 rounded-xl bg-baxsan-blue/10 flex items-center justify-center shrink-0">
                <Phone size={20} className="text-baxsan-blue" />
              </div>
              <div>
                <p className="font-semibold text-baxsan-text text-sm">Phone</p>
                <p className="text-sm text-baxsan-text-secondary">
                  +252 61 000 0000
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-baxsan-bg">
              <div className="w-10 h-10 rounded-xl bg-baxsan-green-light/10 flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-baxsan-green-light" />
              </div>
              <div>
                <p className="font-semibold text-baxsan-text text-sm">Location</p>
                <p className="text-sm text-baxsan-text-secondary">
                  Mogadishu, Somalia
                </p>
              </div>
            </div>
          </div>

          <form
            className="lg:col-span-3 bg-white rounded-2xl p-8 border border-gray-100 shadow-lg shadow-gray-100/50 space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-baxsan-text mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-baxsan-bg border border-transparent focus:border-baxsan-green focus:outline-none focus:ring-2 focus:ring-baxsan-green/20 text-sm transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-baxsan-text mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-baxsan-bg border border-transparent focus:border-baxsan-green focus:outline-none focus:ring-2 focus:ring-baxsan-green/20 text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="service"
                className="block text-sm font-medium text-baxsan-text mb-1.5"
              >
                Service Needed
              </label>
              <select
                id="service"
                className="w-full px-4 py-3 rounded-xl bg-baxsan-bg border border-transparent focus:border-baxsan-green focus:outline-none focus:ring-2 focus:ring-baxsan-green/20 text-sm transition-all text-baxsan-text-secondary"
              >
                <option value="">Select a service</option>
                <option value="marketing">Digital Marketing</option>
                <option value="branding">Brand Design</option>
                <option value="web">Web & App Design</option>
                <option value="graphic">Graphic Design</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-baxsan-text mb-1.5"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 rounded-xl bg-baxsan-bg border border-transparent focus:border-baxsan-green focus:outline-none focus:ring-2 focus:ring-baxsan-green/20 text-sm transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-baxsan-green text-white font-semibold hover:bg-baxsan-green-dark transition-all shadow-lg shadow-baxsan-green/25 w-full sm:w-auto justify-center"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
