import { Dumbbell, Sparkles } from 'lucide-react'
import AnimatedReveal from '../ui/AnimatedReveal'
import Button from '../ui/Button'

const footerLinks = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'AI Coach', 'Mobile App'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact', 'Privacy', 'Terms'],
  },
]

export default function Footer() {
  return (
    <footer>
      {/* Final CTA - light section */}
      <AnimatedReveal>
        <div className="text-center py-24 px-6 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-headline font-black tracking-tight text-text-primary mb-4">
            Ready to start{' '}
            <span className="text-accent">training smarter</span>?
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto">
            Join 500K+ athletes already using AI to transform their fitness.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Button variant="primary" size="lg">
              <Sparkles className="w-4 h-4" />
              Start Free Trial
            </Button>
            <Button variant="secondary" size="lg">
              Book a Demo
            </Button>
          </div>
        </div>
      </AnimatedReveal>

      {/* Dark footer */}
      <div className="bg-surface-dark text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center">
                  <Dumbbell className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-headline font-bold">
                  Kinetic
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI-powered fitness coaching for athletes who demand more.
              </p>
            </div>

            {/* Link columns */}
            {footerLinks.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  {col.title}
                </h3>
                <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-gray-400 hover:text-white transition-colors no-underline"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
            <span className="text-gray-500 text-xs">
              &copy; {new Date().getFullYear()} Kinetic AI. All rights reserved.
            </span>
            <div className="flex items-center gap-6">
              {['Twitter', 'Instagram', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-gray-500 hover:text-white text-xs transition-colors no-underline"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
