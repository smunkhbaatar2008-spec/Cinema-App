import { PageFooter } from "@/components/home/PageFooter";
import { PageHeader } from "@/components/home/PageHeader";
import { PageMain } from "@/components/home/PageMain";
export default function Home() {
  return (
    <main className="w-screen flex flex-col">
      <PageHeader />
      <PageMain />
      <PageFooter/>
    </main>
  );
}
