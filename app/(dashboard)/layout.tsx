import { getLeagues } from '@/lib/db/queries';
import DashboardLayout from '@/components/layouts/DashboardLayout';

export default async function Layout({
  children
}: {
  children: React.ReactNode;
}) {
  const leagues = await getLeagues();

  return <DashboardLayout leagues={leagues}>{children}</DashboardLayout>;
}
