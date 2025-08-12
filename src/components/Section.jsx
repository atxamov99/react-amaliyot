import React from 'react'
import img6 from '../assets/img6.jpg'

const Section = () => {
  return (
     <section>
     <div className="bg-[#f9f9f9] flex justify-center mt-[50px] py-16">
      <div className="text-center max-w-2xl">
        {/* Title */}
        <h2 className="text-2xl font-medium text-[#2A254B]">
          Join the club and get the benefits
        </h2>

        {/* Subtitle */}
        <p className="mt-4 text-sm text-gray-600">
          Sign up for our newsletter and receive exclusive offers on new <br /> ranges,
          sales, pop up stores and more
        </p>

        {/* Input + Button */}
        <div className="mt-8 flex justify-center">
          <input
            type="email"
            placeholder="your@email.com"
            className="px-4 py-3 w-72 outline-none border border-gray-300 text-sm text-gray-700 placeholder-gray-400"
          />
          <button className="bg-[#2A254B] text-white px-6 py-3 text-sm hover:bg-[#1f1b3a] transition">
            Sign up
          </button>
        </div>
      </div>
    </div>

    <div className="flex flex-col md:flex-row items-center md:items-stretch">
      <div className="bg-white flex-1 flex flex-col justify-center p-10">
        <h2 className="text-2xl font-medium text-[#2A254B]">
          From a studio in London to a global brand with over 400 outlets
        </h2>
        <p className="mt-6 text-sm text-gray-600 leading-relaxed">
          When we started Avion, the idea was simple. Make high quality
          furniture affordable and available for the mass market.
        </p>
        <p className="mt-4 text-sm text-gray-600 leading-relaxed">
          Handmade, and lovingly crafted furniture and homeware is what we live,
          breathe and design so our Chelsea boutique become the hotbed for the
          London interior design community.
        </p>
        <button className="mt-[200px] px-6 py-3 w-[150px] bg-gray-100 text-sm hover:bg-gray-200 transition">
          Get in touch
        </button>
      </div>
      
      <div className="flex-1">
        <img
          src={img6}
          alt="About Us"
          className="w-[750px] h-[550px] object-cover"
        />
      </div>
    </div>
  </section>
)

}

export default Section