export default function Location() {
  return (
    <div className="relative z-50 min-h-screen bg-white font-sans py-24 px-6 flex items-center justify-center">
      <div className="w-full max-w-6xl">
       

        {/* Photo Grid */}
        <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-4 gap-6">

          {/* Big (2x2) */}
          <div className="relative col-span-2 row-span-2 rounded-xl overflow-hidden aspect-square shadow-sm">
            <img
              src="https://media.telanganatoday.com/wp-content/uploads/2024/05/Hyderabad-among-top-10-Indian-cities-in-Oxford-Economics-Ranking-mk.jpg"
              className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
            />
          </div>

          {/* 2x1 wide */}
          <div className="relative col-span-2 rounded-xl overflow-hidden aspect-[2/1] shadow-sm">
            <img
              src="https://propertysimplify.com/wp-content/uploads/2025/02/Bangalore-Real-Estate-Investment.jpg"
              className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
            />
          </div>

          {/* Small 1x1 */}
          <div className="relative rounded-xl overflow-hidden aspect-square shadow-sm">
            <img
              src="https://vj-prod-website-cms.s3.ap-southeast-1.amazonaws.com/1765681589chennai-1696645169332.jpg"
              className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
            />
          </div>

          {/* Small 1x1 */}
          <div className="relative rounded-xl overflow-hidden aspect-square shadow-sm">
            <img
              src="https://i.ytimg.com/vi/voZQ4xCS6fE/maxresdefault.jpg"
              className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
            />
          </div>

          {/* Full width bottom */}
    

        </div>
      </div>
    </div>
  );
}
