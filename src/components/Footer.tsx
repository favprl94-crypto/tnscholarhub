import { Link } from '@tanstack/react-router'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-green-700 flex items-center justify-center">
                <span className="text-white font-bold text-sm">TN</span>
              </div>
              <div>
                <div className="font-bold text-white text-sm">TN Scholar Hub</div>
                <div className="text-xs text-green-400">tnscholarhub.in</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Empowering Tamil Nadu students through simplified access to scholarships and government financial aid.
            </p>
            <div className="mt-4 flex gap-3">
              <span className="px-3 py-1 bg-green-900 text-green-300 text-xs rounded-full">Tamil | English</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/otr', label: 'OTR Registration' },
                { to: '/scholarships', label: 'All Scholarships' },
                { to: '/aadhaar', label: 'Aadhaar Guidelines' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Scholarships */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Key Scholarships</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/scholarships" className="hover:text-white transition-colors">National Merit Scholarship</Link></li>
              <li><Link to="/scholarships" className="hover:text-white transition-colors">APJ Abdul Kalam Scholarship</Link></li>
              <li><Link to="/scholarships" className="hover:text-white transition-colors">Post Matric SC Scholarship</Link></li>
              <li><Link to="/scholarships" className="hover:text-white transition-colors">Central Medical Assistance</Link></li>
              <li><Link to="/scholarships" className="hover:text-white transition-colors">BC Welfare Scholarships</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Helpdesk</Link></li>
              <li><Link to="/contact#faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Track Application</Link></li>
            </ul>
            <div className="mt-4 p-3 bg-gray-800 rounded-lg text-xs text-gray-400">
              <div className="font-semibold text-gray-300 mb-1">Helpline</div>
              <div>📞 044-2522-0111</div>
              <div>✉ support@tnscholarhub.in</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500">© 2024 TN Scholar Hub. An initiative to empower Tamil Nadu students.</p>
          <div className="flex gap-4 text-xs text-gray-500">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
