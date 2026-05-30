"use client";

import { useState } from "react";
import Link from "next/link";

export default function CountrySearch({ countries }) {
  const [search, setSearch] = useState("");

  const filteredCountries = countries.filter((country) =>
    country.name.common
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 border rounded-lg mb-6"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCountries.map((country) => (
          <div
            key={country.cca3}
            className="border rounded-lg p-4 shadow"
          >
            <h2 className="font-bold text-lg">
              {country.name.common}
            </h2>

            <p>
              Capital: {country.capital?.[0] || "N/A"}
            </p>

            <Link
              href={`/countries/${country.cca3}`}
              className="text-blue-600"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}