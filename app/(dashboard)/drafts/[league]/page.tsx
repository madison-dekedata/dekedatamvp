export default async function DraftsPage({
  params
}: {
  params: Promise<{ league: string }>;
}) {
  const { league } = await params;

  return (
    <section className="flex-1 p-4 lg:p-8">
      <h1 className="text-lg lg:text-2xl font-medium mb-6">
        Draft Hub - {league.toUpperCase()}
      </h1>
      <p className="text-gray-600">{league.toUpperCase()} draft hub content coming soon.</p>
    </section>
  );
}
