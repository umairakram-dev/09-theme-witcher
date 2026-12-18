
import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false)

  //useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
    setCopied(false)

  }, [length, numberAllowed, charAllowed])

  const copyPasswordToClipboard = useCallback(async () => {
    try {
      await window.navigator.clipboard.writeText(password)
      passwordRef.current?.select()
      passwordRef.current?.setSelectionRange(0, 999)
      setCopied(true)
    } catch (error) {
      console.error("Copy failed", error)
    }
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (

    <div className="min-h-screen w-full bg-black flex justify-center items-start px-4 pt-10">

      <div className="w-full max-w-lg bg-slate-800 text-white rounded-2xl shadow-2xl p-6">

        <h1 className="text-2xl font-bold text-center mb-6 text-white">
          Password Generator
        </h1>

        {/* Password Input and Copy Button */}

        <div className="flex w-full bg-white rounded-lg overflow-hidden mb-6">

          <input
            type="text"
            value={password}
            className="outline-none w-full py-3 px-4 text-gray-800 font-medium"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />

          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 font-semibold transition-colors"
          >
            {copied ? "Copied!" : "Copy"}
          </button>

        </div>

        {/* Password Length Slider */}

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

          <div className="flex items-center gap-3 flex-1 min-w-0">

            <label className="text-orange-400 font-semibold whitespace-nowrap">
              Length: {length}
            </label>

            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="w-full cursor-pointer accent-orange-500"
              onChange={(e) => {
                setLength(Number(e.target.value))
              }}
            />

          </div>

        </div>

        {/* Number and Character Options */}

        <div className="flex flex-wrap items-center gap-5 text-sm">

          <div className="flex items-center gap-2">

            <input
              type="checkbox"
              checked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev)
              }}
              className="w-4 h-4 accent-orange-500 cursor-pointer"
            />

            <label htmlFor="numberInput" className="cursor-pointer">
              Numbers
            </label>

          </div>

          <div className="flex items-center gap-2">

            <input
              type="checkbox"
              checked={charAllowed}
              id="characterInput"
              onChange={() => {
                setCharAllowed((prev) => !prev)
              }}
              className="w-4 h-4 accent-orange-500 cursor-pointer"
            />

            <label htmlFor="characterInput" className="cursor-pointer">
              Special Characters
            </label>

          </div>

        </div>

      </div>

    </div>

  )
}

export default App
