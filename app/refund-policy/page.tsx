"use client";

import Link from "next/link";

export default function RefundPolicyPage() {
  const sections = [
    { id: "overview", title: "1. Overview & Billing" },
    { id: "pilots", title: "2. Pilot Evaluations" },
    { id: "cancellation", title: "3. Cancellation & Renewal" },
    { id: "refunds", title: "4. Refund Eligibility" },
    { id: "settlement", title: "5. Refund Processing" },
    { id: "contact", title: "6. Billing Support" },
  ];

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-[#1E40AF] selection:text-white">
      <section className="bg-[#F8FAFC] pt-20 pb-12 px-6 border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#1E40AF] text-xs font-bold uppercase tracking-wider mb-6">
            Legal &amp; Governance
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B1220] mb-6">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
            Subscription billing, workspace cancellation, and refund terms for
            Capivue Enterprise Bid Intelligence.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 font-medium mt-6">
            <span>Entity: Capivue Solutions Pvt Ltd (India)</span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-slate-300"></span>
            <span>Merchant of Record: Dodo Payments</span>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
          <aside className="lg:w-1/4 shrink-0 hidden lg:block">
            <div className="sticky top-24">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                On This Page
              </h3>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-sm text-slate-600 hover:text-[#1E40AF] hover:bg-slate-50 transition-colors py-1.5 px-2 rounded -mx-2 leading-snug"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-xs text-slate-500 leading-relaxed">
                  Billing questions?
                </p>
                <a
                  href="mailto:contact@capivuetech.com"
                  className="mt-2 inline-block text-xs font-semibold text-[#1E40AF] hover:underline"
                >
                  contact@capivuetech.com →
                </a>
              </div>
            </div>
          </aside>

          <article className="lg:w-3/4 max-w-3xl">
            <div className="space-y-12">
              <div id="overview" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">
                  1. Overview &amp; Billing
                </h2>
                <div className="space-y-4 text-[17px] text-slate-700 leading-[1.75]">
                  <p>
                    Capivue Solutions Pvt Ltd (&ldquo;Capivue,&rdquo;
                    &ldquo;we,&rdquo; or &ldquo;our&rdquo;) provides enterprise
                    SaaS subscriptions billed in advance on a monthly,
                    quarterly, or annual cycle.
                  </p>
                  <p>
                    All online checkout transactions, subscription invoicing,
                    and applicable tax collection are processed by our Merchant
                    of Record,{" "}
                    <strong className="text-[#0B1220]">Dodo Payments</strong>.
                    Capivue does not store raw credit card numbers or banking
                    credentials on its servers.
                  </p>
                </div>
              </div>

              <div id="pilots" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">
                  2. Pilot Evaluations
                </h2>
                <p className="text-[17px] text-slate-700 leading-[1.75]">
                  Teams participating in a scheduled walkthrough or an
                  authorized pilot evaluation are not billed during the
                  evaluation window. Billing begins only when an authorized
                  workspace administrator upgrades to a paid tier or executes
                  an Enterprise Order Form.
                </p>
              </div>

              <div id="cancellation" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">
                  3. Cancellation &amp; Renewal
                </h2>
                <div className="space-y-4 text-[17px] text-slate-700 leading-[1.75]">
                  <p>
                    Workspace administrators may cancel an active subscription
                    at any time by written notice to{" "}
                    <a
                      href="mailto:support@capivuetech.com"
                      className="text-[#1E40AF] underline decoration-blue-400/40 underline-offset-4 hover:text-blue-700"
                    >
                      support@capivuetech.com
                    </a>{" "}
                    at least{" "}
                    <strong className="text-[#0B1220]">
                      7 business days
                    </strong>{" "}
                    before the upcoming renewal date. Cancellation stops
                    auto-renewal; no further billing cycles will be charged.
                  </p>
                  <p>
                    Access to your workspace, data, and audit trails continues
                    until the end of the current paid billing term. If you
                    cancel an annual subscription mid-term, access continues
                    until the end of that annual term; no refund or credit is
                    issued for the unused portion.
                  </p>
                </div>
              </div>

              <div id="refunds" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">
                  4. Refund Eligibility
                </h2>
                <div className="space-y-4 text-[17px] text-slate-700 leading-[1.75]">
                  <p>
                    Subscription fees are generally non-refundable once a
                    billing cycle has commenced. We will, however, issue a
                    refund in the following cases:
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <h3 className="text-lg font-semibold text-[#0B1220]">
                      A. Duplicate or Erroneous Charges
                    </h3>
                    <p className="mt-2 text-[16px] text-slate-600 leading-relaxed">
                      If your organization was charged more than once for the
                      same billing period due to a technical or payment gateway
                      error, the duplicate charge will be refunded.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <h3 className="text-lg font-semibold text-[#0B1220]">
                      B. Provisioning Failure
                    </h3>
                    <p className="mt-2 text-[16px] text-slate-600 leading-relaxed">
                      If Capivue is unable to provision your workspace and you
                      have been charged, the charge for the affected term will
                      be refunded.
                    </p>
                  </div>
                </div>
              </div>

              <div id="settlement" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">
                  5. Refund Processing
                </h2>
                <p className="text-[17px] text-slate-700 leading-[1.75]">
                  Approved refunds are initiated through Dodo Payments and
                  credited back to the original payment method in accordance
                  with Dodo Payments&apos; settlement timeline and your card
                  issuer&apos;s or bank&apos;s processing schedule.
                </p>
              </div>

              <div id="contact" className="scroll-mt-24">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">
                  6. Billing Support
                </h2>
                <p className="text-[17px] text-slate-700 leading-[1.75] mb-6">
                  To request a cancellation, tax invoice copy, or billing
                  review, please contact us with your workspace name and
                  invoice number.
                </p>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-4 text-[17px]">
                  <div>
                    <div className="font-semibold text-[#0B1220] mb-1">
                      Billing &amp; Refunds
                    </div>
                    <a
                      href="mailto:support@capivuetech.com"
                      className="text-[#1E40AF] hover:underline"
                    >
                      support@capivuetech.com
                    </a>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <Link
                    href="/privacy-policy"
                    className="text-[#1E40AF] hover:underline font-medium"
                  >
                    Privacy Policy →
                  </Link>
                  <Link
                    href="/terms-of-service"
                    className="text-[#1E40AF] hover:underline font-medium"
                  >
                    Terms of Service →
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}