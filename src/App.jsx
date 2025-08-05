import { useState } from 'react'
import { LC, UC, NC, SC } from './passChar'
import './App.css'

function App() {
  const [uppercase, setUppercase] = useState(false)
  const [lowercase, setLowercase] = useState(false)
  const [number, setNumber] = useState(false)
  const [symbol, setSymbol] = useState(false)
  const [passwordlen, setPasswordlen] = useState(12)
  const [fpass, setFpass] = useState('')

  const functionHandler = () => {
    let charSet = ""
    let finalPass = ""
    if (uppercase || lowercase || number || symbol) {
      if (uppercase) charSet += UC
      if (lowercase) charSet += LC
      if (number) charSet += NC
      if (symbol) charSet += SC
      for (let i = 0; i < passwordlen; i++) {
        finalPass += charSet.charAt(Math.floor(Math.random() * charSet.length))
      }
      setFpass(finalPass)
    } else {
      alert("Please select at least one character type.")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-purple-700 via-yellow-400 to-pink-500">
      <form className="bg-white/90 shadow-2xl rounded-3xl p-8 w-full max-w-md backdrop-blur-md">
        <h1 className="text-4xl font-extrabold text-center text-purple-700 mb-6 drop-shadow-lg">Password Generator</h1>
        <div className="mb-6">
          <input
            className="w-full px-4 py-3 rounded-xl bg-gray-100 text-xl font-mono text-purple-700 border-2 border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            type="text"
            readOnly
            placeholder="Your password"
            value={fpass}
          />
        </div>
        <div className="mb-4 flex items-center justify-between">
          <label className="text-lg font-medium text-purple-800">Password Length</label>
          <input
            className="w-16 px-2 py-1 rounded-lg border border-purple-300 text-center text-purple-700 font-semibold focus:outline-none focus:ring-2 focus:ring-purple-400"
            type="number"
            max={30}
            min={4}
            value={passwordlen}
            onChange={e => setPasswordlen(Number(e.target.value))}
          />
        </div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-lg text-purple-800">Uppercase</label>
          <input
            type="checkbox"
            className="w-5 h-5 accent-purple-600"
            checked={uppercase}
            onChange={() => setUppercase(!uppercase)}
          />
        </div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-lg text-purple-800">Lowercase</label>
          <input
            type="checkbox"
            className="w-5 h-5 accent-purple-600"
            checked={lowercase}
            onChange={() => setLowercase(!lowercase)}
          />
        </div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-lg text-purple-800">Number</label>
          <input
            type="checkbox"
            className="w-5 h-5 accent-purple-600"
            checked={number}
            onChange={() => setNumber(!number)}
          />
        </div>
        <div className="mb-6 flex items-center justify-between">
          <label className="text-lg text-purple-800">Symbol</label>
          <input
            type="checkbox"
            className="w-5 h-5 accent-purple-600"
            checked={symbol}
            onChange={() => setSymbol(!symbol)}
          />
        </div>
        <button
          className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white text-xl font-bold shadow-lg hover:from-pink-500 hover:to-yellow-400 transition"
          type="button"
          onClick={functionHandler}
        >
          Generate Password
        </button>
      </form>
    </div>
  )
}

export default App
