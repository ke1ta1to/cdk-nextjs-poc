export const dynamic = "force-dynamic";

export default async function FetchTestPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    cache: "no-store",
  });

  const data = await res.json();

  return (
    <div>
      <p>Fetch Test Page - This page fetches data on every request.</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
      {/* fetch time */}
      <p>Fetch time: {new Date().toISOString()}</p>
    </div>
  );
}
