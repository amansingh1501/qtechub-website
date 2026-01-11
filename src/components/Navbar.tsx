import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail } from 'lucide-react'
import logoImage from '../assets/logo.png'

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img
                src={logoImage}
                alt="Quantum Edu Research Hub"
                className="h-60 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <Link key={item.name} to={item.href}>
                  <span
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      location.pathname === item.href
                        ? 'text-primary-blue bg-light-blue'
                        : 'text-gray-700 hover:text-primary-blue hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="hidden xl:flex items-center space-x-4">
            <a
              href="tel:+919810180179"
              className="flex items-center text-primary-blue font-medium text-sm hover:text-secondary-blue transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              +91 9810180179
            </a>
            <a
              href="mailto:contactus@qtechub.in"
              className="flex items-center text-primary-blue font-medium text-sm hover:text-secondary-blue transition-colors"
            >
              <Mail className="w-4 h-4 mr-2" />
              contactus@qtechub.in
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-primary-blue hover:bg-gray-50"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  location.pathname === item.href
                    ? 'text-primary-blue bg-light-blue'
                    : 'text-gray-700 hover:text-primary-blue hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="border-t pt-4 mt-4 space-y-2">
              <a
                href="tel:+919810180179"
                className="flex items-center text-primary-blue font-medium text-sm"
              >
                <Phone className="w-4 h-4 mr-2" />
                +91 9810180179
              </a>
              <a
                href="mailto:contactus@qtechub.in"
                className="flex items-center text-primary-blue font-medium text-sm"
              >
                <Mail className="w-4 h-4 mr-2" />
                contactus@qtechub.in
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
