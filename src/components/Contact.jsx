import React from "react";

function Contact() {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-24">
      <div className="max-w-6xl mt-9 px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT: ABOUT */}
        <div>
          <img
            src="/Images/bus2.jpeg"
            alt="Promise bus"
            className="h-20 mb-6 rounded-lg shadow-md"
          />

          <p className="text-gray-600 leading-relaxed text-lg">
            Promise Bus’s vision is to provide safe, reliable, and
            comfortable transportation that connects people and communities
            while delivering on our promise of excellence..
          </p>
        </div>

        {/* RIGHT: CONTACT DETAILS */}
        <div>
          <h2 className="text-3xl   font-bold text-[#008000] mb-10 relative inline-block">
            Contact Us
            <span className="absolute left-0 -bottom-2 w-16 h-1 bg-[#008000] rounded"></span>
          </h2>

          <div className="space-y-6">
            {/* Location */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#008000]  text-white text-xl">
                📍
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="text-gray-800 font-semibold">
                  Promise Bus in Nairobi
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#008000] text-white text-xl">
                📞
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-gray-800 font-semibold">0720877655</p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex items-center gap-4">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#008000] text-white text-xl">
                📧
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-gray-800 font-semibold">
                  promisebus@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
