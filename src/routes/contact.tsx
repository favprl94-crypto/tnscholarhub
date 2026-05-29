import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

const faqs = [
  {
    q: 'What is the difference between OTR and scholarship application?',
    a: 'OTR (One-Time Registration) creates a unique student ID on the National Scholarship Portal. It is a prerequisite for scholarship applications — you need to complete OTR first, then separately apply for each scholarship scheme you are eligible for.',
  },
  {
    q: 'I forgot my OTR ID. How can I retrieve it?',
    a: 'You can retrieve your OTR ID by visiting the NSP portal (scholarships.gov.in) and clicking "Find Registration". Enter your registered mobile number to receive your OTR ID via SMS.',
  },
  {
    q: 'How long does scholarship approval take?',
    a: 'The approval timeline varies by scheme. Typically, document verification takes 2-4 weeks, and fund disbursement takes 2-4 weeks after approval. Total time can range from 1 to 3 months from the date of application.',
  },
  {
    q: 'Can I apply for multiple scholarships with one OTR?',
    a: 'Yes! That is the primary benefit of OTR. Once you have your OTR ID, you can apply for all eligible scholarship schemes — state and central — without registering again.',
  },
  {
    q: 'My scholarship was rejected. What should I do?',
    a: 'Check the rejection reason in your dashboard. Common reasons include document mismatch, Aadhaar demographic errors, income limit exceeded, or eligibility mismatch. Correct the issue and reapply before the deadline, or contact the helpdesk for assistance.',
  },
  {
    q: 'Is the scholarship amount directly credited to my bank account?',
    a: 'Yes. Approved scholarship amounts are directly credited to your Aadhaar-linked bank account through Direct Benefit Transfer (DBT). Ensure your bank account is Aadhaar-linked and active.',
  },
  {
    q: 'What happens if I miss the scholarship application deadline?',
    a: 'Unfortunately, applications after the deadline are generally not accepted. Set up deadline reminders in your dashboard and apply well in advance. Deadlines are rarely extended.',
  },
  {
    q: 'Can hostel students avail additional maintenance allowance?',
    a: 'Yes, many scholarships include a maintenance allowance for hostel students that is higher than the day scholar rate. Specify your boarding status correctly in the application and submit hostel fee receipts.',
  },
]

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Contact & Support</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Our helpdesk team is here to assist Tamil Nadu students with OTR registration, scholarship applications, and technical support.
          </p>
        </div>
      </section>

      <section className="py-14 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Contact cards */}
          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {[
              {
                icon: '📞',
                title: 'Phone Support',
                detail: '044-2522-0111',
                sub: 'Mon–Sat: 9:00 AM – 6:00 PM',
                color: 'border-green-200 bg-green-50',
                action: 'tel:04425220111',
                actionLabel: 'Call Now',
              },
              {
                icon: '✉️',
                title: 'Email Support',
                detail: 'support@tnscholarhub.in',
                sub: 'Response within 24 hours',
                color: 'border-blue-200 bg-blue-50',
                action: 'mailto:support@tnscholarhub.in',
                actionLabel: 'Send Email',
              },
              {
                icon: '💬',
                title: 'Live Chat',
                detail: 'Chat with a support agent',
                sub: 'Available Mon–Fri: 10 AM – 5 PM',
                color: 'border-purple-200 bg-purple-50',
                action: '#chat',
                actionLabel: 'Start Chat',
              },
            ].map(c => (
              <div key={c.title} className={`rounded-2xl border-2 p-6 ${c.color}`}>
                <div className="text-4xl mb-3">{c.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{c.title}</h3>
                <p className="font-semibold text-gray-800 mb-1">{c.detail}</p>
                <p className="text-xs text-gray-500 mb-4">{c.sub}</p>
                <a
                  href={c.action}
                  className="inline-block px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                >
                  {c.actionLabel}
                </a>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-5">Send us a Message</h2>

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-bold text-gray-900 text-xl mb-2">Message Sent!</h3>
                  <p className="text-gray-600 text-sm">Thank you for contacting us. We'll respond within 24 hours on your registered email.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-5 px-5 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mobile Number *</label>
                      <input
                        required
                        type="tel"
                        placeholder="10-digit mobile"
                        value={form.mobile}
                        onChange={e => setForm({ ...form, mobile: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                    <input
                      required
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
                    <select
                      required
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    >
                      <option value="">Select a topic</option>
                      <option>OTR Registration Help</option>
                      <option>Scholarship Application Issue</option>
                      <option>Document Upload Problem</option>
                      <option>Payment Issue</option>
                      <option>Application Status</option>
                      <option>Aadhaar Verification Problem</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your issue in detail..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Additional info */}
            <div className="space-y-5">
              {/* District offices */}
              <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-4">District Helpdesk Offices</h3>
                <div className="space-y-3">
                  {[
                    { dist: 'Chennai', contact: '044-2522-0111', email: 'chennai@tnscholarhub.in' },
                    { dist: 'Coimbatore', contact: '0422-2523-0222', email: 'coimbatore@tnscholarhub.in' },
                    { dist: 'Madurai', contact: '0452-2524-0333', email: 'madurai@tnscholarhub.in' },
                    { dist: 'Trichy', contact: '0431-2525-0444', email: 'trichy@tnscholarhub.in' },
                    { dist: 'Salem', contact: '0427-2526-0555', email: 'salem@tnscholarhub.in' },
                  ].map(o => (
                    <div key={o.dist} className="flex items-center justify-between text-sm py-2 border-b border-gray-100 last:border-0">
                      <span className="font-semibold text-gray-700">{o.dist}</span>
                      <div className="text-right">
                        <div className="text-gray-600">{o.contact}</div>
                        <div className="text-xs text-gray-400">{o.email}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Working hours */}
              <div className="bg-blue-50 rounded-2xl border border-blue-100 p-5">
                <h3 className="font-bold text-blue-900 mb-3">⏰ Support Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-blue-800">
                    <span>Monday – Friday</span><span className="font-semibold">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between text-blue-800">
                    <span>Saturday</span><span className="font-semibold">10:00 AM – 4:00 PM</span>
                  </div>
                  <div className="flex justify-between text-blue-800">
                    <span>Sunday & Holidays</span><span className="font-semibold text-red-600">Closed</span>
                  </div>
                </div>
                <div className="mt-3 p-3 bg-blue-100 rounded-xl text-xs text-blue-800">
                  For urgent issues during scholarship deadlines, email support is monitored on weekends.
                </div>
              </div>
            </div>
          </div>

          {/* FAQ section */}
          <div id="faq">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <details key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm group">
                  <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-gray-900 text-sm list-none">
                    <span>{faq.q}</span>
                    <span className="ml-4 flex-shrink-0 text-gray-400 group-open:rotate-180 transition-transform duration-200">▼</span>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
