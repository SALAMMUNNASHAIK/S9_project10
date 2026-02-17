import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black flex items-center justify-center p-4">
      
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-10 w-full max-w-md text-center text-white">
        
        {/* Badge */}
        <span className="inline-block bg-purple-500/20 text-purple-300 text-xs font-semibold px-4 py-1 rounded-full mb-6 tracking-wide">
          Premium Access
        </span>

        {/* Title */}
        <h1 className="text-4xl font-extrabold mb-3 tracking-wide">
          NextGen Dashboard
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 mb-8 text-sm">
          Experience a sleek, powerful and modern user interface built for performance.
        </p>

        {/* Feature List */}
        <ul className="text-left text-sm space-y-3 mb-8">
          <li className="flex items-center gap-3 hover:text-purple-300 transition">
            🔒 Advanced Security
          </li>
          <li className="flex items-center gap-3 hover:text-purple-300 transition">
            📊 Real-time Analytics
          </li>
          <li className="flex items-center gap-3 hover:text-purple-300 transition">
            ⚡ Lightning Fast UI
          </li>
        </ul>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter your username"
          className="w-full bg-white/20 border border-white/30 text-white placeholder-gray-300 rounded-xl px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:bg-white/30 transition"
        />

        {/* Buttons */}
        <div className="flex gap-4">
          <button className="flex-1 bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition duration-300 shadow-lg hover:scale-105">
            Sign In
          </button>

          <button className="flex-1 border border-purple-400 text-purple-300 hover:bg-purple-600 hover:text-white py-3 rounded-xl font-semibold transition duration-300">
            Register
          </button>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-400 mt-8">
          © 2026 NextGen Technologies
        </p>
      </div>

    </div>
  )
}

export default App
