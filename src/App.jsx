// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import { useState } from 'react';

import chayImage from './chay.avif';

import './index.css'
function App() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-gradient-to-b from-[#fdf6e3] to-[#f5deb3] text-center px-4 sm:px-6 font-sans">
   
      <div className="mt-10">
        <img
          src={chayImage}
          alt="Chai Logo"
          className="max-w-[100px] max-h-[100px] transition-transform duration-500 hover:rotate-12 hover:scale-110"
        />
      </div>


      <div className="flex flex-col items-center justify-center flex-grow">
        <h1 className="text-6xl font-extrabold text-[#4b2e2e] mb-6 tracking-wide animate-fadeIn">
          Chai Culture
        </h1>
        <p className="text-3xl text-[#d4af37] font-semibold mb-4 animate-pulse animate-slideUp">
          Coming Soon...
        </p>
        <p className="text-lg text-[#4b2e2e] italic mb-10 max-w-md animate-fadeIn">
          Brew the Royal Tradition
        </p>
        <p className="text-lg text-[#4b2e2e] italic mb-10 max-w-md animate-fadeIn">
  Premium instant chai tea premix inspired by royal Indian households
</p>

        
        <div className="w-32 sm:w-48 border-t-4 border-[#d4af37] mb-8"></div>

  
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="flex flex-col sm:flex-row sm:space-x-2 w-full max-w-md px-4"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow px-4 py-2 rounded-md border border-[#d4af37] focus:outline-none focus:ring-2 focus:ring-[#d4af37] mb-3 sm:mb-0"
            required
          />
          <button
            type="submit"
            className="px-4 py-2 bg-[#d4af37] text-white font-semibold rounded-md hover:bg-[#4b2e2e] transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Notify Me
          </button>
        </form>

        {submitted && (
          <p className="mt-4 text-[#4b2e2e] font-medium animate-fadeIn">
            ✅ Thank you! We’ll notify you when we launch.
          </p>
        )}
      </div>


<footer className="py-6">
  <p className="text-xs sm:text-sm text-[#4b2e2e] mb-3">
    Stay connected with us
  </p>
  <div className="flex justify-center space-x-6 sm:space-x-12">
    <a href="#" className="hover:opacity-80 transition-transform duration-300 hover:scale-110">
      <img src="/i.jpg" alt="Instagram" className="max-w-[40px] max-h-[40px]" />
    </a>
    <a href="#" className="hover:opacity-80 transition-transform duration-300 hover:scale-110">
      <img src="/f.png" alt="Facebook" className="max-w-[40px] max-h-[40px]" />
    </a>
    <a href="#" className="hover:opacity-80 transition-transform duration-300 hover:scale-110">
      <img src="/c.png" alt="Contact" className="max-w-[40px] max-h-[40px]" />
    </a>
  </div>
</footer>

    </div>
  );
}

export default App;