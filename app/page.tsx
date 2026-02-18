export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">

      <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">
        Math Labs
      </h1>

      <p className="text-xl text-gray-400 mb-10 text-center max-w-xl">
        Compare ancient and modern number systems.
        Discover which math system wins in speed, logic and beauty.
      </p>

      <div className="flex gap-6">
        <a
          href="/compare"
          className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-xl text-lg transition"
        >
          Start Comparing →
        </a>

        <a
          href="/about"
          className="px-8 py-4 border border-gray-600 rounded-xl hover:bg-gray-900 transition"
        >
          Learn More
        </a>
      </div>

    </main>
  );
}
