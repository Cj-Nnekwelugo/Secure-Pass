import Icon from './Icon.jsx'

const tips = [
  {
    title: 'Use a different password for every account',
    detail: 'A unique password helps prevent a compromised login from putting your other accounts at risk.',
  },
  {
    title: 'Turn on multi-factor authentication',
    detail: 'MFA adds another verification step if someone learns your password.',
  },
  {
    title: 'Use a reputable password manager',
    detail: 'A manager can help you create and keep track of strong, unique passwords.',
  },
  {
    title: 'Choose a longer password',
    detail: 'Longer passwords generally offer more possible combinations. Use the length control above.',
  },
]

function TipsCard() {
  return (
    <section id="safety-tips" aria-labelledby="tips-title" className="mt-8 scroll-mt-40 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/80 to-white p-5 sm:p-7">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm shadow-emerald-100">
          <Icon name="sparkles" className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="tips-title" className="text-lg font-bold tracking-tight text-[#102b3f]">Password safety checklist</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">A strong password is one part of protecting your accounts. These habits help, too.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tips.map(({ title, detail }) => (
              <li key={title} className="rounded-2xl border border-emerald-100/80 bg-white/85 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <Icon name="check" className="h-4 w-4 shrink-0 text-emerald-600" />
                  {title}
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-700">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default TipsCard
