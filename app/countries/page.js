import CountryFilter from "../../components/CountryFilter";

export default async function CountriesPage() {

  // This page can be statically rendered and cached.

  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3",
    {
      cache: "force-cache",
    }
  );

  const countries = await res.json();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-4 text-center">
        Explore Countries
      </h1>

      <p className="text-center mb-8">
        Total Countries: {countries.length}
      </p>

      <CountryFilter countries={countries} />
    </div>
  );
}