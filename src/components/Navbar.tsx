import { Link, useLocation } from '@tanstack/react-router'
import { useState } from 'react'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const links = [
    { to: '/', label: 'Home' },
    { to: '/otr', label: 'OTR Registration' },
    { to: '/scholarships', label: 'Scholarships' },
    { to: '/aadhaar', label: 'Aadhaar Guide' },
    { to: '/dashboard', label: 'My Dashboard' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg gradient-cta flex items-center justify-center">
              <span className="text-white font-bold text-sm">TN</span>
            </div>
            <div>
              <div className="font-bold text-gray-900 text-sm leading-tight">TN Scholar Hub</div>
              <div className="text-xs text-green-700 leading-tight">tnscholarhub.in</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium nav-link pb-1 transition-colors ${
                  location.pathname === link.to
                    ? 'text-green-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/otr"
              className="ml-2 px-4 py-2 bg-green-700 text-white text-sm font-semibold rounded-lg hover:bg-green-800 transition-colors"
            >
              Register OTR →
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 pt-3">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-lg mb-1 ${
                  location.pathname === link.to
                    ? 'bg-green-50 text-green-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/otr"
              onClick={() => setMobileOpen(false)}
              className="block mt-2 px-3 py-2 bg-green-700 text-white text-sm font-semibold rounded-lg text-center"
            >
              Register OTR →
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
