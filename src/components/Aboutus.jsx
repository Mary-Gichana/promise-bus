function Aboutus() {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE */}
        <div>
          <p className="text-[#008000] italic mb-4">About Us</p>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            PROMISE BUSES
          </h2>
        </div>

        {/* RIGHT SIDE */}
        <div className="text-gray-700 mt-16 text-lg leading-relaxed">
          <p className="mb-4">
            Promise Bus is a trusted transport service dedicated to providing
            safe, reliable, and comfortable journeys for passengers. We connect
            cities and communities while ensuring every traveler enjoys a smooth
            and convenient travel experience.
          </p>

          <p className="mb-10">
            Our mission is to deliver excellent transport services through
            professionalism, punctuality, and customer care. At Promise Bus, we
            are committed to making every journey safe, comfortable, and
            dependable.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Aboutus;
