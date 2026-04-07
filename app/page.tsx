import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      
      <Image 
        src="/logo.png"
        alt="DFL Logo"
        width={320}
        height={320}
        className="mb-6"
      />

      <h1 className="text-4xl font-bold mb-4">
        Digital Fishing League
      </h1>

      <p className="text-lg text-gray-300 mb-8">
        Compétitions de pêche 100% digitales
      </p>

      <button className="bg-yellow-500 text-black px-6 py-3 rounded-full font-semibold">
        Application en cours de développement
      </button>

    </main>
  );
}