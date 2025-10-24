import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/lib/auth/session';

export default async function HomePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('session');

  if (sessionCookie) {
    try {
      await verifyToken(sessionCookie.value);
      redirect('/dashboard');
    } catch {
      redirect('/sign-in');
    }
  } else {
    redirect('/sign-in');
  }
}
