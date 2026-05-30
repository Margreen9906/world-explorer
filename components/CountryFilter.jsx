"use client";

import { useState } from "react";
import CountryCard from "./CountryCard";

export default function CountryFilter({ countries }) {
  const [region, setRegion] = useState("All");

  const filteredCountries =
    region === "All"
      ? countries
      : countries.filter(
          (country) => country.region === region
        );

  return (
    <>
      <div className="mb-8">
        <label className="block text-lg font-semibold mb-2">
          Filter by Region
        </label>

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-4 text-lg shadow-sm"
        >
          <option value="All">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      <p className="mb-6 text-lg font-medium">
        Countries Found: {filteredCountries.length}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCountries.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </>
  );
}