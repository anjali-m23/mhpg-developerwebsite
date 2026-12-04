import React from 'react'
import { Link } from 'react-router'

function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 ">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#EBE8DF] p-8 text-center space-y-5 shadow-subtle">
        <div className="text-6xl font-black text-stone-300 font-mono">404</div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-stone-500"> Experience Not Found</h2>
          <p className="text-xs text-stone-500">
            The page you're searching for might have concluded or moved to a new route.
          </p>

        </div>
        <div className="flex itent-center justify-center gap-3 pt-2">
          <Link to="/">
          
            <button className="bg-green-700 flex-1 p-2 rounded-xl text-white  hover:bg-green-800">
              Home
            </button>
          </Link>
          <Link to="/explore">
            <button className="bg-green-800 flex-1 p-2 rounded-xl text-white hover:bg-green-700">
              More Explore
            </button>

          </Link>
        </div>

      </div>
    </div>
  )
}

export default NotFound