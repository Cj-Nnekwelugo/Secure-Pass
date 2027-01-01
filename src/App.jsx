import { useState } from 'react'
import Header from './components/Header.jsx'
import PasswordGenerator from './components/PasswordGenerator.jsx'
import SavedPasswords from './components/SavedPasswords.jsx'
import TipsCard from './components/TipsCard.jsx'
import InformationSections from './components/InformationSections.jsx'
import useSavedPasswords from './hooks/useSavedPasswords.js'
import { generatePassword } from './utils/password.js'

const initialOptions = {
  lowercase: true,
  uppercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
}

function createInitialPassword() {
  try {
    return { password: generatePassword(16, initialOptions), error: '' }
  } catch (error) {
    return { password: '', error: error.message }
  }
}

function App() {
  const [initialPassword] = useState(createInitialPassword)
  const [password, setPassword] = useState(initialPassword.password)
  const [length, setLength] = useState(16)
  const [options, setOptions] = useState(initialOptions)
  const [generationError, setGenerationError] = useState(initialPassword.error)
  const [notice, setNotice] = useState('')
  const savedPasswords = useSavedPasswords()

  function regenerate() {
    try {
      setPassword(generatePassword(length, options))
      setGenerationError('')
      setNotice('A new password is ready.')
    } catch (error) {
      setGenerationError(error.message)
      setNotice('')
    }
  }

  function updateOptions(nextOptions) {
    setOptions(nextOptions)
    if (!Object.keys(nextOptions).some((key) => key !== 'excludeAmbiguous' && nextOptions[key])) {
      setPassword('')
      setGenerationError('Select at least one character type to generate a password.')
      setNotice('')
    } else {
      setGenerationError('')
    }
  }

  async function copyPassword(value) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable.')
      await navigator.clipboard.writeText(value)
      setNotice('Password copied to clipboard.')
      setGenerationError('')
    } catch {
      setNotice('Clipboard access is unavailable. Select the password text and copy it manually.')
      setGenerationError('')
    }
  }

  function savePassword(label) {
    const result = savedPasswords.addPassword(label, password)
    if (result) {
      setNotice(`“${label}” was saved on this device.`)
      setGenerationError('')
    } else {
      setGenerationError(savedPasswords.error || 'This password could not be saved.')
    }
    return result
  }

  async function copySavedPassword(value) {
    await copyPassword(value)
  }

  function deleteSavedPassword(id) {
    if (savedPasswords.deletePassword(id)) {
      setNotice('Saved entry deleted from this device.')
      setGenerationError('')
    }
  }

  return (
    <div className="relative isolate min-h-screen min-w-80 overflow-x-clip bg-[#f5f8f7] font-sans text-slate-900 antialiased">
      <a href="#main-content" className="sr-only z-50 rounded-lg bg-white px-4 py-2 font-semibold text-slate-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus-visible:outline-2 focus-visible:outline-emerald-700">
        Skip to content
      </a>
      <div className="pointer-events-none absolute -left-32 top-56 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-36 top-[34rem] h-96 w-96 rounded-full bg-teal-100/40 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 pb-12 sm:px-8 lg:px-10">
        <Header />
        <main id="main-content" className="mx-auto max-w-4xl scroll-mt-40">
          <div className="mb-8 text-center sm:mb-11">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-emerald-800 shadow-sm shadow-emerald-100/60 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              PRIVATE, BROWSER-BASED GENERATION
            </p>
            <h1 className="text-[2rem] font-bold leading-tight tracking-tight text-[#102b3f] sm:text-5xl">
              Strong passwords, <span className="text-emerald-700">made simple.</span>
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
              Create a random password in seconds. Generation happens in your browser, with simple controls to make it yours.
            </p>
            <ul aria-label="SicherPass benefits" className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-2 text-[11px] font-medium text-slate-700 sm:gap-3 sm:text-xs">
              <li className="rounded-full border border-slate-200/80 bg-white/85 px-3 py-1.5">Browser-based secure randomness</li>
              <li className="rounded-full border border-slate-200/80 bg-white/85 px-3 py-1.5">No account or password upload</li>
            </ul>
          </div>

          <div id="generator" className="scroll-mt-40">
            <PasswordGenerator
              password={password}
              length={length}
              options={options}
              onLengthChange={setLength}
              onOptionsChange={updateOptions}
              onGenerate={regenerate}
              onCopy={copyPassword}
              onSave={savePassword}
            />
          </div>

          {(notice || generationError) && (
            <p aria-live="polite" role="status" className={`mt-4 text-center text-sm font-medium ${generationError ? 'text-rose-700' : 'text-emerald-700'}`}>
              {notice || generationError}
            </p>
          )}
          <SavedPasswords
            passwords={savedPasswords.passwords}
            error={savedPasswords.error}
            onDelete={deleteSavedPassword}
            onCopy={copySavedPassword}
          />
          <TipsCard />
          <InformationSections />
          <footer className="mt-10 border-t border-slate-200/80 pt-6 text-center text-xs leading-5 text-slate-600">
            <p>Passwords are generated in your browser. Saved entries stay in local browser storage and are not encrypted.</p>
            <p className="mt-2">Designed by <a href="https://cjnnekwelugo.vercel.app/" className="font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">CJ</a></p>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
