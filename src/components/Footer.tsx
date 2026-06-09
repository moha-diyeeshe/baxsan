export default function Footer() {
  return (
    <footer className="bg-baxsan-text text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Baxsan"
              className="h-8 w-8 object-contain brightness-0 invert"
            />
            <span className="text-lg font-bold tracking-wide">BAXSAN</span>
          </div>

          <p className="text-sm text-gray-400 text-center">
            Digital Marketing · Design · Branding
          </p>

          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Baxsan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
