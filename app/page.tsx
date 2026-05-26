export default function Page() {
  const faqs = [
    {
      q: "How does it intercept Slack meeting requests?",
      a: "FocusGuard uses Slack's Events API and webhooks to monitor incoming messages and calendar invite links. When a meeting request arrives during your focus block, it automatically replies with your custom message."
    },
    {
      q: "Can I customize the auto-response message?",
      a: "Yes. After connecting your Slack workspace you can write your own focus-time message, set different responses per time block, and choose whether to defer or decline the request."
    },
    {
      q: "Does it work with Google Calendar and Outlook?",
      a: "FocusGuard reads your calendar availability via OAuth to know when focus blocks are active. It supports Google Calendar and Microsoft Outlook out of the box."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Slack Productivity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Block Slack Meeting Requests<br />
          <span className="text-[#58a6ff]">During Focus Time</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          FocusGuard monitors your Slack workspace and automatically declines or defers meeting requests during your predefined focus blocks — so you stay in flow without the interruptions.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Protecting Focus Time
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for 7-day trial</p>
      </section>

      {/* Feature highlights */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid sm:grid-cols-3 gap-4 text-center">
        {[
          { icon: "🛡️", title: "Auto-Decline", desc: "Instantly replies to meeting requests with your custom message" },
          { icon: "📅", title: "Calendar Sync", desc: "Reads Google Calendar & Outlook to detect active focus blocks" },
          { icon: "✏️", title: "Custom Messages", desc: "Set different responses per focus block or time of day" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-sm text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to protect deep work</p>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              "Unlimited focus blocks",
              "Custom auto-response messages",
              "Google Calendar & Outlook sync",
              "Slack workspace integration",
              "Analytics dashboard",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started — $12/mo
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">7-day free trial · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} FocusGuard. All rights reserved.
      </footer>
    </main>
  );
}
