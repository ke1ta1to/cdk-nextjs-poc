export const dynamic = "force-dynamic";

export default async function DynamicPage() {
  const now = new Date().toISOString();
  return (
    <div>
      <p>Dynamic Page - This page revalidates every 10 seconds.</p>
      <p>Current time: {now}</p>
    </div>
  );
}
