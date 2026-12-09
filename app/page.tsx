import { PageFooter } from "@/components/home/PageFooter";
import { PageHeader } from "@/components/home/PageHeader";
import { PageMain } from "@/components/home/PageMain";

type HomePageProps = {
  searchParams: Promise<{ q?: string; hall?: string }>;
};

const HomePage = async ({ searchParams }: HomePageProps) => {
  const { q, hall } = await searchParams;

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-8 sm:gap-8">
      <PageHeader />
      <PageMain q={q} hall={hall} />
      <PageFooter />
    </main>
  );
};

export default HomePage;
