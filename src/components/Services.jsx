const services = [
  {
    title: "City to City Transport",
    description:
      "We provide reliable and comfortable bus services connecting major cities and towns, ensuring passengers travel safely and on time.",
    image: "/Images/bus6.jpeg",
  },
  {
    title: "Daily Commuter Services",
    description:
      "Our buses operate daily routes designed for commuters, offering convenient and affordable transport for work, school, and personal travel.",
    image: "/Images/bus7.jpeg",
  },
  {
    title: "Comfortable Long Distance Travel",
    description:
      "We offer modern buses equipped with comfortable seating and spacious interiors for enjoyable long-distance journeys.",
    image: "/Images/bus8.jpeg",
  },
  {
    title: "Group & Private Transport",
    description:
      "Promise Bus provides private bus hire services for schools, organizations, tours, and special events.",
    image: "/Images/bus9.jpeg",
  },
  {
    title: "Safe & Professional Drivers",
    description:
      "Our drivers are experienced professionals committed to safety, punctuality, and providing the best travel experience.",
    image: "/Images/bus5.jpeg",
  },
  {
    title: "Extensive Travel Routes",
    description:
      "We offer reliable transport services across major towns and cities in Kenya including Mombasa, Malindi, Nairobi, Isinya, Naivasha, Nakuru, Kisumu, Kisiani, Luanda, Buyangu, Yala, Kodiaga, Rangala, Ugunja, Sega, Bumala, Matayos, Busia, Butula, Ogalo, Eldoret, Webuye, Bungoma, Malaba, Misikhu, Kamukuywa, Kimilili, Chwele, Lwakhakha, Kitale, Kapenguria, Lodwar, Kakuma, and Lokichogio.",
    image: "/Images/bus10.jpeg",
  },
];

function Services() {
  return (
    <section className="bg-gray-50 py-20 px-6 md:px-16">
      <div className="max-w-7xl mt-9">
        {/* HEADER */}
        <div className="mb-14 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Promise Bus offers reliable and comfortable transportation services
            designed to make every journey safe, convenient, and enjoyable. Our
            services include:
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* IMAGE */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-40 object-cover"
              />

              {/* CONTENT */}
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
