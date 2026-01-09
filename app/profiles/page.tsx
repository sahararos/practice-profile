type Props = {
    searchParams: Promise<{
        page?: string;
    }>;
};

export default async function ProfilesPage({ searchParams }: Props) {
    const sp = await searchParams; // unwrap the Promise (get the real object)
    
    const currentPage = Number(sp.page) || 1;

  return (
    <main style={{ padding: 24 }}>
      <h1>Profiles</h1>
      <p>Current page: {currentPage}</p>
    </main>
  );
}
