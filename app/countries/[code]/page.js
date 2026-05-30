import Link from "next/link";

export default async function CountryDetailsPage({ params }) {

  const { code } = await params;

  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${code}`,
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  const country = Array.isArray(data) ? data[0] : data;

  if (!country || country.status === 404) {
    return (
      <div className="text-center mt-10">
        <h1 className="text-3xl font-bold">
          Country Not Found
        </h1>
      </div>
    );
  }

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((currency) => currency.name)
        .join(", ")
    : "N/A";

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link
        href="/countries"
        className="inline-block mb-6 bg-gray-700 text-white px-4 py-2 rounded"
      >
        ← Back to Countries
      </Link>

      <img
        src={country.flags?.png}
        alt={country.name?.common}
        className="w-full max-h-96 object-cover rounded-lg shadow-lg"
      />

      <h1 className="text-4xl font-bold mt-6 mb-4">
        {country.name?.common}
      </h1>

      <div className="space-y-3 text-lg">
        <p>
          <strong>Official Name:</strong>{" "}
          {country.name?.official}
        </p>

        <p>
          <strong>Capital:</strong>{" "}
          {country.capital?.[0] || "N/A"}
        </p>

        <p>
          <strong>Region:</strong>{" "}
          {country.region}
        </p>

        <p>
          <strong>Subregion:</strong>{" "}
          {country.subregion || "N/A"}
        </p>

        <p>
          <strong>Population:</strong>{" "}
          {country.population.toLocaleString()}
        </p>

        <p>
          <strong>Languages:</strong>{" "}
          {languages}
        </p>

        <p>
          <strong>Currencies:</strong>{" "}
          {currencies}
        </p>

        <p>
          <strong>Time Zones:</strong>{" "}
          {country.timezones?.join(", ")}
        </p>
      </div>

      <a
        href={country.maps?.googleMaps}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
      >
        View on Google Maps
      </a>
    </div>
  );
}