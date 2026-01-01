import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 p-6 text-white">
        
        <div>
          <h1 className="text-4xl font-bold mb-4">Daily Notes App</h1>
          <p className="mb-2">
            Capture your thoughts, ideas, and daily tasks in one place.
          </p>
          <p className="mb-2">
            This app helps you stay organized and productive every day.
          </p>
          <p>
            Simple design with powerful note management features.
          </p>
        </div>

        <img
          src="/dailybnotes.jpeg"
          className="w-80 rotate-[-8deg] rounded-xl shadow-xl"
          alt="notes"
        />
      </div>
    </div>
    </div>
  )
}

export default page
