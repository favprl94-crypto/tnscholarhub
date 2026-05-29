import { createFileRoute, Link } from '@tanstack/react-router'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/otr')({
  component: OTRPage,
})

function OTRPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <OTRHero />
      <OTRSteps />
      <OTRFees />
      <OTRWarnings />
      <OTRFaq />
      <Footer />
    </div>
  )
}

function OTRHero() {
  return (
    <section className="gradient-hero text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-5">
          <span className="text-sm font-medium">🪪 One-Time Registration (OTR)</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Complete Your OTR — The Gateway to All Scholarships
        </h1>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          OTR (One-Time Registration) is mandatory for all scholarship applications on the National Scholarship Portal (NSP). Register once and apply to multiple schemes.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="https://scholarships.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white text-green-800 font-bold rounded-xl hover:bg-green-50 transition-colors shadow-lg"
          >
            🌐 Go to NSP Portal
          </a>
          <Link
            to="/scholarships"
            className="px-6 py-3 bg-white/20 border border-white/40 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors"
          >
            Browse Scholarships →
          </Link>
        </div>
      </div>
    </section>
  )
}

const otrSteps = [
  {
    number: '01',
    icon: '📱',
    title: 'Register with Mobile Number',
    detail: 'Visit the National Scholarship Portal (scholarships.gov.in) and click on "New Registration". Enter your active mobile number — this will be your primary contact for all OTP and SMS communication.',
    tips: ['Use a mobile number that will be active for several years', 'Ensure the mobile number is linked to your Aadhaar if possible', 'You will receive a reference number via SMS after registration'],
    color: 'border-l-blue-400',
    bgColor: 'bg-blue-50',
  },
  {
    number: '02',
    icon: '📨',
    title: 'Receive Reference Number',
    detail: 'After mobile verification, you will receive a unique reference number via SMS. Save this number carefully — you will need it to continue your OTR process and for future reference.',
    tips: ['Screenshot and save the reference number', 'The reference number is valid for 30 days', 'Use this number to resume incomplete registration'],
    color: 'border-l-green-400',
    bgColor: 'bg-green-50',
  },
  {
    number: '03',
    icon: '📲',
    title: 'Download Required Apps',
    detail: 'Download two mandatory apps from the official app store: (1) NSP OTR App — for completing registration, and (2) Aadhaar Face RD App — developed by UIDAI for face authentication.',
    tips: ['NSP OTR App is available on Google Play Store and iOS App Store', 'Aadhaar Face RD App (by UIDAI) must be the official version', 'Ensure apps are updated to the latest version'],
    color: 'border-l-purple-400',
    bgColor: 'bg-purple-50',
  },
  {
    number: '04',
    icon: '👤',
    title: 'Complete Face Authentication',
    detail: 'Open the NSP OTR App and complete Aadhaar-based Face Authentication using the Aadhaar Face RD App. Ensure good lighting and hold the phone steady for a clear facial scan.',
    tips: ['Ensure good lighting — avoid backlight or shadows on face', 'Match Aadhaar details exactly (name, DOB, gender)', 'If face authentication fails 3 times, use fingerprint authentication'],
    color: 'border-l-orange-400',
    bgColor: 'bg-orange-50',
  },
  {
    number: '05',
    icon: '🪪',
    title: 'Receive OTR ID',
    detail: 'Upon successful face authentication, your unique OTR ID is generated. This ID is your permanent identifier for all scholarship applications. Pay the ₹250 registration fee to activate.',
    tips: ['OTR ID is permanent — do not share it with anyone', 'Store OTR ID in a secure note or take a screenshot', 'One OTR ID per student — creating multiple OTRs may cause disqualification'],
    color: 'border-l-red-400',
    bgColor: 'bg-red-50',
  },
  {
    number: '06',
    icon: '🎓',
    title: 'Apply for Scholarships',
    detail: 'Use your OTR ID to log in and apply for any scholarship. Browse 20+ central and state schemes. Complete the application with required documents and submit before the deadline.',
    tips: ['OTR ID ≠ Scholarship Application — apply separately for each scheme', 'Check eligibility criteria before applying', 'Keep all documents ready before starting application'],
    color: 'border-l-teal-400',
    bgColor: 'bg-teal-50',
  },
]

function OTRSteps() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Step-by-Step OTR Process</h2>
          <p className="text-gray-500 mt-2">Follow these 6 steps to complete your One-Time Registration</p>
        </div>

        <div className="space-y-5">
          {otrSteps.map((step, i) => (
            <div key={step.number} className={`rounded-2xl border border-gray-100 border-l-4 shadow-sm overflow-hidden ${step.color}`}>
              <div className="p-5 md:p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${step.bgColor}`}>
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-gray-400">STEP {step.number}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{step.detail}</p>

                    <div className="space-y-1.5">
                      {step.tips.map((tip, j) => (
                        <div key={j} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="text-green-600 mt-0.5 flex-shrink-0">✓</span>
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function OTRFees() {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">OTR Fee & Payment</h2>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="text-4xl mb-3">💳</div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Registration Fee</h3>
            <div className="text-4xl font-bold text-green-700 mb-3">₹250</div>
            <p className="text-sm text-gray-600 mb-4">One-time fee payable online via UPI, Net Banking, Debit/Credit Card, or e-wallet.</p>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2"><span className="text-green-600">✓</span> Accepted: UPI (GPay, PhonePe, Paytm)</div>
              <div className="flex items-center gap-2"><span className="text-green-600">✓</span> Accepted: Net Banking (all major banks)</div>
              <div className="flex items-center gap-2"><span className="text-green-600">✓</span> Accepted: Debit / Credit Cards</div>
              <div className="flex items-center gap-2"><span className="text-green-600">✓</span> Payment receipt sent to registered mobile</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="text-4xl mb-3">🔐</div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Secure Payment</h3>
            <p className="text-sm text-gray-600 mb-4">All payments are processed through the National Scholarship Portal's official secure payment gateway.</p>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-green-50 border border-green-200 rounded-xl">
                <div className="font-semibold text-green-800 mb-1">After Payment:</div>
                <div className="text-green-700">Your OTR ID is immediately activated for scholarship applications.</div>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl">
                <div className="font-semibold text-blue-800 mb-1">Download Receipt:</div>
                <div className="text-blue-700">Payment confirmation receipt can be downloaded from your dashboard for future reference.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function OTRWarnings() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">⚠️ Critical Warnings</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              icon: '🚫',
              title: 'One OTR Per Student',
              desc: 'Each student is allowed only ONE OTR ID. Creating multiple OTRs using different mobile numbers or Aadhaar IDs may result in disqualification from all scholarship schemes.',
              color: 'border-red-200 bg-red-50',
              titleColor: 'text-red-800',
            },
            {
              icon: '⚠️',
              title: 'OTR ≠ Scholarship Application',
              desc: 'Completing OTR registration does NOT mean you have applied for a scholarship. You must separately apply for each scholarship scheme after getting your OTR ID.',
              color: 'border-amber-200 bg-amber-50',
              titleColor: 'text-amber-800',
            },
            {
              icon: '📋',
              title: 'Aadhaar Details Must Match',
              desc: 'Your name, date of birth, and gender in the application must exactly match your Aadhaar card. Any mismatch will cause rejection.',
              color: 'border-orange-200 bg-orange-50',
              titleColor: 'text-orange-800',
            },
            {
              icon: '🔒',
              title: 'Do Not Share OTR ID',
              desc: 'Your OTR ID is confidential. Do not share it with anyone, including agents or intermediaries who claim to help with applications.',
              color: 'border-purple-200 bg-purple-50',
              titleColor: 'text-purple-800',
            },
          ].map(w => (
            <div key={w.title} className={`rounded-2xl border-2 p-5 ${w.color}`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl">{w.icon}</span>
                <div>
                  <h3 className={`font-bold text-base mb-1 ${w.titleColor}`}>{w.title}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{w.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const otrFaqs = [
  {
    q: 'What is OTR and why is it mandatory?',
    a: 'OTR (One-Time Registration) is a one-time process on the National Scholarship Portal that creates a unique ID for each student. It is mandatory because all scholarship applications on NSP and affiliated state portals require an OTR ID to verify student identity securely.',
  },
  {
    q: 'Can I apply for scholarships without OTR?',
    a: 'No. As of 2024, all major central and most state scholarships in Tamil Nadu require a valid OTR ID. Without OTR, you cannot submit applications on the National Scholarship Portal.',
  },
  {
    q: 'What if my Aadhaar face authentication fails?',
    a: 'If face authentication fails 3 consecutive times, try fingerprint authentication or iris scan. Ensure good lighting and face the camera directly. If issues persist, visit the nearest Common Service Centre (CSC) or contact the NSP helpline.',
  },
  {
    q: 'Can a parent create OTR for minor children?',
    a: 'Yes. A parent/guardian can create a maximum of 2 OTRs for minor children using their own Aadhaar. Minor students can also use parent/guardian Aadhaar when their own Aadhaar is not available.',
  },
  {
    q: 'How long does the OTR process take?',
    a: 'The entire OTR process typically takes 15–30 minutes if you have all required documents ready and your internet connection is stable. The OTR ID is generated immediately after successful face authentication and fee payment.',
  },
  {
    q: 'Is the ₹250 fee refundable?',
    a: 'No, the ₹250 OTR registration fee is non-refundable. Ensure you complete the registration correctly to avoid having to pay again.',
  },
]

function OTRFaq() {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {otrFaqs.map((faq, i) => (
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

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm mb-4">Still have questions about OTR?</p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-colors"
          >
            Contact Our Helpdesk
          </Link>
        </div>
      </div>
    </section>
  )
}
