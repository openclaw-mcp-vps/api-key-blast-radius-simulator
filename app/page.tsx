export default function Page() {
  const faqs = [
    {
      q: 'Which services are supported?',
      a: 'AWS, GCP, GitHub, Stripe, Twilio, SendGrid, and more. New integrations added monthly.'
    },
    {
      q: 'Do you store my API keys?',
      a: 'Never. Keys are used ephemerally to query permissions and are never persisted to disk or database.'
    },
    {
      q: 'What does the blast radius report include?',
      a: 'A full resource map, breach scenario simulations, severity scores, and least-privilege recommendations.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Security Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Know Your API Key&apos;s{' '}
          <span className="text-[#58a6ff]">Blast Radius</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload an API key and instantly see every resource an attacker could reach, simulate real breach scenarios, and get actionable permission minimization recommendations.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Simulating — $49/mo
        </a>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🔍', title: 'Permission Mapping', desc: 'Enumerate every resource accessible with your key across supported services.' },
            { icon: '💥', title: 'Breach Simulation', desc: 'Model attacker paths and quantify the real-world impact of a compromised key.' },
            { icon: '🔒', title: 'Least-Privilege Advice', desc: 'Get a tailored policy diff to shrink your attack surface immediately.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$49</p>
          <p className="text-[#8b949e] mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited API key scans',
              'All supported integrations',
              'Full blast radius reports',
              'Breach scenario simulations',
              'Least-privilege policy diffs',
              'Email alerts on scope changes',
              'Priority support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} API Key Blast Radius Simulator. All rights reserved.
      </footer>
    </main>
  )
}
