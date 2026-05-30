export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-4xl font-bold mb-6">
        About World Explorer
      </h1>

      <p className="mb-4 text-lg">
        World Explorer is a Next.js project that allows users
        to explore countries around the world using real-time
        data from the REST Countries API.
      </p>

      <p className="mb-4 text-lg">
        Users can browse countries, view detailed information,
        search for countries, and open locations on Google Maps.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        API Used
      </h2>

      <p className="mb-4 text-lg">
        REST Countries API
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Next.js Topics Practiced
      </h2>

      <ul className="list-disc ml-6 space-y-2 text-lg">
        <li>App Router</li>
        <li>File-based Routing</li>
        <li>Shared Layouts</li>
        <li>Server Components</li>
        <li>Client Components</li>
        <li>Dynamic Routes</li>
        <li>Data Fetching</li>
        <li>Caching</li>
        <li>Static Rendering</li>
        <li>Dynamic Rendering</li>
      </ul>
    </div>
  );
}