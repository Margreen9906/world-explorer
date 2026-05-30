import Link from "next/link";

export default function Home() {
  return (
    <section className="text-center py-20">

      <h1 className="text-5xl font-bold mb-6">
        🌍 World Explorer
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Explore countries around the world and learn about their capitals,
        flags, populations, languages, currencies, and more.
      </p>

      <Link
        href="/countries"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Explore Countries
      </Link>

    </section>
  );
}