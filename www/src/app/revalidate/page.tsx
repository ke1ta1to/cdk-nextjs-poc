export const revalidate = 10; // seconds

export default async function RevalidatePage() {
  const now = new Date().toISOString();
  return (
    <div>
      <p>Revalidate Page - This page revalidates every 10 seconds.</p>
      <p>Current time: {now}</p>
    </div>
  );
}
