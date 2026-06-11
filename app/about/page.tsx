import styles from "../Home.module.css"
/*export default function About() {
  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-900">About Me</h1>

    
      <div className="flex flex-col md:flex-row items-center md:items-start gap-12 bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100">
        


      
        <div className="flex-1 space-y-6 pt-4 text-center md:text-left">
          <p className="text-gray-600 leading-relaxed text-lg">
            I am a Computer Science student who obtained my Baccalaureate in <span className="text-blue-600 font-semibold">2025</span>.<br/>
            Currently studying at <span className="font-medium text-gray-800">ISAMM</span> and also learning Web Development at <span className="font-medium text-gray-800">GoMyCode</span>.<br/>
            I love building modern, clean, and responsive interfaces using <span className="font-bold text-blue-700">Tailwind CSS</span>.
          </p>

          <div className="bg-slate-50 p-6 rounded-xl border border-gray-100">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">My Skills & Tools</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              <li className="bg-blue-100/70 text-blue-800 px-3 py-1.5 rounded-full text-center text-sm font-medium shadow-sm">HTML</li>
              <li className="bg-green-100/70 text-green-800 px-3 py-1.5 rounded-full text-center text-sm font-medium shadow-sm">CSS</li>
              <li className="bg-yellow-100/70 text-yellow-900 px-3 py-1.5 rounded-full text-center text-sm font-medium shadow-sm">JavaScript</li>
              <li className="bg-purple-100/70 text-purple-800 px-3 py-1.5 rounded-full text-center text-sm font-medium shadow-sm">React</li>
              <li className="bg-pink-100/70 text-pink-800 px-3 py-1.5 rounded-full text-center text-sm font-medium shadow-sm">Next.js</li>
              <li className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-full text-center text-sm font-medium shadow-sm">Git</li>
              <li className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-full text-center text-sm font-medium shadow-sm">GitHub</li>
              <li className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-full text-center text-sm font-medium shadow-sm">VS Code</li>
            </ul>
          </div>

          <p className="text-gray-700 italic text-center md:text-left pt-2 border-t border-gray-100">
            Passionate about coding, learning new technologies, and turning ideas into real web applications!
          </p>
        </div>
      </div>
    </div>
  );
}*/
import Image from "next/image";


export default function About() {
  return (
    <section  className="min-h-screen flex items-center justify-center">

      <div className="flex-1">
        <h2 className="text-4xl font-bold mb-4">About Me</h2>
        <p className="text-gray-600 mb-4">
   <p className="text-gray-600 leading-relaxed text-lg">
            I am a Computer Science student who obtained my Baccalaureate in <span className="text-blue-600 font-semibold">2025</span>.<br/>
            Currently studying at <span className="font-medium text-gray-800">ISAMM</span> and also learning Web Development at <span className="font-medium text-gray-800">GoMyCode</span>.<br/>
            I love building modern, clean, and responsive interfaces using <span className="font-bold text-blue-700">Tailwind CSS</span>.
          </p>        </p>
        <p className="text-gray-600">
          I enjoy learning new technologies and creating beautiful user experiences.
        </p>
      </div>

      <div className="flex-1">
        <Image
          src="/profile.jpeg"
          alt="profile"
          width={400}
          height={400}
          className={styles.profileImg}
        />
      </div>
      

    </section>
  );
}