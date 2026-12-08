import { PageFooter } from "@/components/home/PageFooter";
import { PageHeader } from "@/components/home/PageHeader";
import { PageMain } from "@/components/home/PageMain";

type HomePageProps = {
  searchParams: Promise<{ q?: string; hall?: string }>;
};

const HomePage = async ({ searchParams }: HomePageProps) => {
  const { q, hall } = await searchParams;

  return (
    <main className="w-screen flex flex-col">
      <PageHeader />
      <PageMain q={q} hall={hall} />
      <PageFooter />
    </main>
  );
};

export default HomePage;
