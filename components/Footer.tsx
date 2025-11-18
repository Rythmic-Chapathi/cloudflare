import Link from 'next/link'
import MountainLogo from './MountainLogo'

export default function Footer() {
  return (
    <footer className="bg-cream-100/50 border-t border-warm-200/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <MountainLogo size={40} className="text-warm-700" />
              </div>
              <span className="text-xl font-medium text-warm-700">
                Peak Designs
              </span>
            </div>
            <p className="text-warm-600 text-sm leading-relaxed">
              Creative design and development services by Rithwik Kothapalli.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-medium text-warm-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-warm-600 hover:text-terracotta-600 text-sm transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-warm-600 hover:text-terracotta-600 text-sm transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-warm-600 hover:text-terracotta-600 text-sm transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/start-project" className="text-warm-600 hover:text-terracotta-600 text-sm transition-colors">
                  Start Your Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-medium text-warm-800 mb-4">Get in Touch</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:rithwik.kothapalli@gmail.com"
                  className="text-warm-600 hover:text-terracotta-600 text-sm transition-colors"
                >
                  rithwik.kothapalli@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-warm-200/50 text-center">
          <p className="text-warm-600 text-sm">
            © {new Date().getFullYear()} Peak Designs. Made with care by{' '}
            <span className="font-medium text-warm-800">Rithwik Kothapalli</span>.
          </p>
        </div>
      </div>
    </footer>
  )
}

