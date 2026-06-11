import Image from "next/image";

export default function Projects() {
  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-10 text-center">
        My Projects
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        {/* Project 1 */}
         <h2 className="font-bold text-lg mt-4">
            Movie App 🎬
          </h2>
          <p className="text-gray-500">
            React & Next.js movie application
          </p>
        <div className="group bg-white rounded-2xl p-4 shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/project1.png"
              alt="Movie App"
              width={400}
              height={250}
              className="object-cover transition duration-300 group-hover:scale-105 group-hover:brightness-110"
            />
          </div>

         
        </div>

        {/* Project 2 */}
        
          <h2 className="font-bold text-lg mt-4">
            Games 🎮
          </h2>
          <p className="text-gray-500">
            React & Next.js
          </p>
        <div className="group bg-white rounded-2xl p-4 shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/project2.png"
              alt="Games"
              width={400}
              height={250}
              className="object-cover transition duration-300 group-hover:scale-105 group-hover:brightness-110"
            />
               <Image
              src="/project3.png"
              alt="Project 3"
              width={400}
              height={250}
              className="object-cover transition duration-300 group-hover:scale-105 group-hover:brightness-110"
            />
          </div>

        </div>

        {/* Project 3 */}
   

        {/* Project 4 */}
         <h2 className="font-bold text-lg mt-4">
            Weather App 🌤️
          </h2>
          <p className="text-gray-500">
            React & Next.js weather application
          </p>
        <div className="group bg-white rounded-2xl p-4 shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/project4.png"
              alt="Weather App"
              width={400}
              height={250}
              className="object-cover transition duration-300 group-hover:scale-105 group-hover:brightness-110"
            />
          </div>

         
        </div>

      </div>
    </div>
  );
}