import BlogDetail from './BlogDetail';

export function generateStaticParams(): { id: string }[] {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
  ];
}

interface PageProps {
  params: Promise<{ id: string }>;  // 👈 note Promise here
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params; // 👈 unwrap it
  return <BlogDetail blogId={id} />;
}
