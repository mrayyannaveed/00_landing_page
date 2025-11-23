
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#4B38C3] to-[#00A9C3] text-white font-sans">
      <header className="flex items-center justify-between p-6 max-w-screen-xl mx-auto">
          <h1 className="text-4xl font-bold mr-10" style={{ fontFamily: "cursive" }}>Canva</h1>
        <div className="flex items-center">
          <nav className="hidden md:flex items-center space-x-8 text-lg">
            <a href="#" className="hover:text-gray-300">Design</a>
            <a href="#" className="hover:text-gray-300">Product</a>
            <a href="#" className="hover:text-gray-300">Plans</a>
            <a href="#" className="hover:text-gray-300">Business</a>
            <a href="#" className="hover:text-gray-300">Education</a>
            <a href="#" className="hover:text-gray-300">Help</a>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <button className="bg-[#6C55F9] hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg">
            Sign up
          </button>
          <button className="bg-white text-black font-bold py-2 px-4 rounded-lg">
            Log in
          </button>
        </div>
      </header>

      <main className="flex flex-col items-center justify-center text-center py-24 px-4">
        <h2 className="text-8xl font-bold leading-tight">
          A new era
          <br />
          of imagination
        </h2>
        <p className="text-xl mt-6 max-w-2xl">
          Discover a whole new world of skills and tools
          <br />
          designed to put your imagination to work.
        </p>
        <div className="flex space-x-4 mt-10">
          <button className="bg-white text-black font-bold py-4 px-8 rounded-lg text-lg">
            Start designing for free
          </button>
          <button className="bg-gray-800 bg-opacity-50 text-white font-bold py-4 px-8 rounded-lg text-lg">
            Explore our launches
          </button>
        </div>
      </main>

      {/* <div className="absolute bottom-0 left-0 right-0 h-48 overflow-hidden">
        <div className="flex justify-center items-end h-full">
            <div className="relative w-full max-w-screen-lg h-full">
                <div className="absolute bottom-[-20px] left-[15%]">
                    <Image src="/file.svg" alt="A" width={80} height={80} />
                </div>
                <div className="absolute bottom-[-10px] left-[30%]">
                    <Image src="/window.svg" alt="T" width={100} height={100} />
                </div>
                <div className="absolute bottom-[-20px] right-[25%]">
                    <Image src="/globe.svg" alt="Shape" width={120} height={120} />
                </div>
                <div className="absolute bottom-[-15px] right-[10%]">
                    <Image src="/next.svg" alt="Cap" width={100} height={100} />
                </div> 
            </div>
        </div>
      </div> */}
    </div>
  );
}
