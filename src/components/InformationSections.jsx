function InformationSections() {
  return (
    <div className="mt-8 space-y-5">
      <section aria-labelledby="how-it-works-title" className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Simple by design</p>
        <h2 id="how-it-works-title" className="mt-2 text-xl font-bold tracking-tight text-[#102b3f]">How it works</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          SicherPass creates a password in your browser using the Web Crypto API&apos;s secure random values. Choose the length and character types to shape the result; excluding ambiguous characters removes characters that can be easy to confuse.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          <li className="rounded-2xl bg-slate-50 p-4">
            <h3 className="text-sm font-semibold text-slate-800">Set the length</h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">Choose from 8 to 40 characters. Longer is generally harder to guess.</p>
          </li>
          <li className="rounded-2xl bg-slate-50 p-4">
            <h3 className="text-sm font-semibold text-slate-800">Pick character types</h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">Combine lowercase, uppercase, numbers, and symbols to expand the pool.</p>
          </li>
          <li className="rounded-2xl bg-slate-50 p-4">
            <h3 className="text-sm font-semibold text-slate-800">Generate and use</h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">Generate a fresh result, then copy it or label and save it in this browser.</p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="strength-guide-title" className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Know what the meter means</p>
        <h2 id="strength-guide-title" className="mt-2 text-xl font-bold tracking-tight text-[#102b3f]">Password strength guide</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          The meter estimates strength from the selected length and character types. More length and a broader character pool increase the number of possible combinations, but the meter does not test passwords against every attack or account policy.
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Treat the score as a guide, not a guarantee. Use a unique password for every account: reusing one means a password exposed in one place could be tried elsewhere.
        </p>
      </section>

      <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-40 rounded-3xl border border-teal-200 bg-teal-50/60 p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-900">Your browser, your data</p>
        <h2 id="privacy-title" className="mt-2 text-xl font-bold tracking-tight text-[#102b3f]">Privacy and security</h2>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          Password generation happens locally in your browser. Generated passwords are not uploaded or sent to a SicherPass password-storage server. If you choose to save an entry, its label and password are stored in this browser&apos;s local storage.
        </p>
        <p className="mt-3 rounded-xl border border-teal-200/80 bg-white/80 px-4 py-3 text-sm leading-6 text-slate-700">
          <strong className="font-semibold text-slate-900">Important:</strong> Local browser storage is not encrypted. This page is a generator, not a secure vault. Avoid saving sensitive passwords here, especially on a shared device; use a reputable password manager instead.
        </p>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-40 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">A few quick answers</p>
        <h2 id="faq-title" className="mt-2 text-xl font-bold tracking-tight text-[#102b3f]">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-slate-200">
          <details className="group py-4 first:pt-1">
            <summary className="cursor-pointer rounded-md text-sm font-semibold text-slate-800 marker:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
              Are generated passwords uploaded?
            </summary>
            <p className="mt-2 pr-4 text-sm leading-6 text-slate-600">No. Generation runs in your browser, and generated passwords are not sent to a SicherPass server.</p>
          </details>
          <details className="group py-4">
            <summary className="cursor-pointer rounded-md text-sm font-semibold text-slate-800 marker:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
              How do saved passwords work?
            </summary>
            <p className="mt-2 pr-4 text-sm leading-6 text-slate-600">Saved labels and passwords are kept in this browser&apos;s local storage. That storage is not encrypted, so do not treat saved entries as vault-protected.</p>
          </details>
          <details className="group py-4 last:pb-1">
            <summary className="cursor-pointer rounded-md text-sm font-semibold text-slate-800 marker:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
              What if I clear my browser data?
            </summary>
            <p className="mt-2 pr-4 text-sm leading-6 text-slate-600">Clearing this site&apos;s browser storage removes saved entries. SicherPass cannot recover them.</p>
          </details>
        </div>
      </section>
    </div>
  )
}

export default InformationSections
