export default function Location() {

  const destinations = [
    {
      name: 'Hyderabad',
      highlight: 'City of Pearls',
      image: 'https://www.thehosteller.com/_next/image/?url=https%3A%2F%2Fstatic.thehosteller.com%2Fhostel%2Fimages%2Fimage.jpg%2Fimage-1745827838536.jpg&w=2048&q=75',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      name: 'Bengaluru',
      highlight: 'Silicon Valley of India',
      image: 'https://s7ap1.scene7.com/is/image/incredibleindia/bengaluru-palace-bangalore-karnataka-hero?qlt=82&ts=1742175770169',
      gridClass: 'col-span-2 row-span-1'
    },
    {
      name: 'Kochi',
      highlight: 'Queen of the Arabian Sea',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80',
      gridClass: 'col-span-2 row-span-1'
    },
    {
      name: 'Chennai',
      highlight: 'Gateway to South India',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      name: 'Visakhapatnam',
      highlight: 'Jewel of the East Coast',
      image: 'https://images.unsplash.com/photo-1609854534028-b512f5246abc?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmlzYWtoYXBhdG5hbXxlbnwwfHwwfHx8MA%3D%3D',
      gridClass: 'col-span-3 row-span-1'
    }
  ];


 return (
  <div className="relative z-50 bg-white font-sans py-16 px-4  flex items-center justify-center">
     <div className="min-h-screen bg-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            South India Adventure
          </h1>
          <p className="text-xl md:text-2xl text-gray-600">
            5 Amazing Destinations Await
          </p>
        </div>

        {/* Collage Grid */}
        <div className="grid grid-cols-3 gap-4 md:gap-6">
          {destinations.map((destination, index) => (
            <div
              key={index}
              className={`${destination.gridClass} relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group h-40 md:h-48`}
            >
              {/* Image */}
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
              
              {/* Text Content */}
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 text-white">
                <h2 className="text-lg md:text-xl font-bold mb-1">
                  {destination.name}
                </h2>
                <p className="text-xs md:text-sm text-gray-200">
                  {destination.highlight}
                </p>
              </div>
            </div>
          ))}
        </div>

        
       
      </div>
    </div>
  </div>
);

}
