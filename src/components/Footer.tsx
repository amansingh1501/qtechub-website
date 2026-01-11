import { Link } from 'react-router-dom'
import logoImage from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Publication Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-gray-300 cursor-pointer">About Our Services</Link></li>
              <li><Link to="/services" className="hover:text-gray-300 cursor-pointer">Research Publication</Link></li>
              <li><Link to="/contact" className="hover:text-gray-300 cursor-pointer">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Research Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-gray-300 cursor-pointer">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-gray-300 cursor-pointer">Expert Consultation</Link></li>
              <li><Link to="/faq" className="hover:text-gray-300 cursor-pointer">Help Center</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Academic Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/faq" className="hover:text-gray-300 cursor-pointer">FAQ's</Link></li>
              <li><Link to="/services" className="hover:text-gray-300 cursor-pointer">Publication Process</Link></li>
              <li><Link to="/contact" className="hover:text-gray-300 cursor-pointer">Research Guidance</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
            <div className="mb-4">
              <p className="text-sm font-medium mb-2">Address:</p>
              <p className="text-sm text-gray-300">
                New Delhi, Delhi<br />
                Pin - 110024
              </p>
            </div>
            <div className="flex flex-col space-y-2">
              <a href="tel:+919810180179" className="text-sm text-gray-300 hover:text-white">
                +91 9810180179
              </a>
              <a href="mailto:contactus@qtechub.in" className="text-sm text-gray-300 hover:text-white">
                contactus@qtechub.in
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img src={logoImage} alt="Quantum Edu Research Hub" className="h-8 w-auto" />
            <p className="text-sm text-gray-300">© 2024 Quantum Edu Research Hub. All rights reserved</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
