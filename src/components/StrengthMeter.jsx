import { getPasswordStrength } from '../utils/password.js'

const colors = {
  Weak: 'bg-rose-600',
  Fair: 'bg-amber-500',
  Good: 'bg-emerald-400',
  Strong: 'bg-teal-300',
}

function StrengthMeter({ length, options }) {
  const strength = getPasswordStrength(length, options)

  return (
    <div className="mt-5">
      <div className="mb-2 flex items-center justify-between">
        <span id="password-strength-label" className="text-xs font-medium text-slate-300">Estimated password strength</span>
        <span className="text-xs font-semibold text-white">{strength.label}</span>
      </div>
      <div
        aria-labelledby="password-strength-label"
        aria-valuetext={`${strength.label}. Estimate based on password length and selected character types.`}
        aria-valuemax="4"
        aria-valuemin="0"
        aria-valuenow={strength.score}
        className="flex gap-1.5"
        role="meter"
      >
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            aria-hidden="true"
            className={`h-1.5 flex-1 rounded-full ${step <= strength.score ? colors[strength.label] : 'bg-white/20'}`}
          />
        ))}
      </div>
      <p className="mt-2 text-[11px] leading-4 text-slate-300">
        An estimate from length and selected character types, not a guarantee.
      </p>
    </div>
  )
}

export default StrengthMeter
