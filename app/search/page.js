import CountrySearch from "../../components/CountrySearch";

export default async function SearchPage() {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,capital,cca3",
    {
      cache: "force-cache",
    }
  );

  const countries = await res.json();

  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-8">
        Search Countries
      </h1>

      <CountrySearch countries={countries} />
    </div>
  );
}