import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-pink-500 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-4xl grid md:grid-cols-2 gap-8">
        
        <img
          src="/add.jpeg"
          className="w-64 rounded-full rotate-[-5deg]"
          alt="profile"
        />

        <div>
          <h2 className="text-3xl font-semibold mb-4">User Profile</h2>
          <p className="mb-2">
            Manage your personal information easily.
          </p>
          <p className="mb-2">
            Customize your notes experience.
          </p>
          <p>
            Keep your data organized and secure.
          </p>
        </div>
      </div>
    </div>
    </div>
  )
}

export default page
