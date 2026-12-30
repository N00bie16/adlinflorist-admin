import { redirect } from 'next/navigation';
import { getAuthUserId } from '@/lib/auth';

import Navbar from '@/components/navbar'
import prismadb from '@/lib/prismadb';

export default async function DashboardLayout(
  props: {
    children: React.ReactNode
    params: Promise<{ storeId: string }>
  }
) {
  const params = await props.params;

  const {
    children
  } = props;

  const userId = await getAuthUserId();

  if (!userId) {
    redirect('/sign-in');
  }

  const store = await prismadb.store.findFirst({ 
    where: {
      id: params.storeId,
      userId,
    }
   });

  if (!store) {
    redirect('/');
  }

  return (
    <>
      <Navbar />
      {children}
    </>
  );
};
