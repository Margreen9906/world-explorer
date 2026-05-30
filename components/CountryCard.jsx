import Link from "next/link";

export default function CountryCard({ country }) {
  return (
    <div className="border rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={country.flags.png}
        alt={country.name.common}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">

        <h2 className="font-bold text-xl mb-2">
          {country.name.common}
        </h2>

        <p>
          <strong>Capital:</strong>{" "}
          {country.capital?.[0] || "No Capital"}
        </p>

        <p>
          <strong>Region:</strong> {country.region}
        </p>

        <p>
          <strong>Population:</strong>{" "}
          {country.population.toLocaleString()}
        </p>

        <Link
          href={`/countries/${country.cca3}`}
          className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}