import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-slate-900 text-white flex items-center p-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        
        <div>
          <h2 className="text-3xl font-bold mb-4">Notes Statistics</h2>
          <p className="mb-2">
            Track how many notes you write daily.
          </p>
          <p className="mb-2">
            Analyze your productivity using visual data.
          </p>
          <p>
            Stay motivated by viewing your progress.
          </p>
        </div>

        <img
          src="/stat.jpeg"
          className="w-80 rotate-[6deg] scale-105"
          alt="stats"
        />
      </div>
    </div>
    </div>
  )
}

export default page
