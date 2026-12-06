import React from 'react';
import Navbar from '../navbar/Navbar';

const AboutUs = () => {
  return (
    <>
      <Navbar />
      <section className="mt-[5rem] min-h-screen text-xl">
        <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6 ">
          <div className="mx-auto max-w-screen-sm text-center mb-8 lg:mb-16">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900">Meet The Developer</h2>
          </div>
          <div className="mb-6 lg:mb-16 flex justify-center">
            <div className="max-w-2xl w-full items-center rounded-xl shadow p-8" style={{ background: 'linear-gradient(to right, #D1D5DB, #E5E7EB, #F3F4F6)' }}>
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">R</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-gray-900 mb-2">
                  Rohit kumar
                </h3>
                <span className="text-gray-600 font-medium">Galgotias University</span>
                <p className="mt-3 mb-4 font-light text-gray-500">Computer Science Student</p>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Passionate about building meaningful applications that make a positive impact on people's lives.
                  This Mental Health App is designed to help users track their emotional well-being,
                  get AI-powered support, and connect with a supportive community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutUs;
