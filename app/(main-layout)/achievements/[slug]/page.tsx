import type { Metadata } from "next";
import { Suspense as SuspenseWrapper } from "react";
import { notFound } from "next/navigation";
import { getAchievementBySlug } from "@/helper/fetchData";
import ChangePageButton from "@/components/shared/ChangePageButton";
import AchievementDetails from "./_components/AchievementDetails";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const achievement = await getAchievementBySlug(slug);

  if (!achievement) {
    return {
      title: "Achievement Not Found | Rakibul Hasan Portfolio",
      description: "Achievement details not found",
    };
  }

  return {
    title: `${achievement.title} | Achievements - Rakibul Hasan Portfolio`,
    description: `Details of ${achievement.title}`,
    openGraph: {
      title: achievement.title,
      images: achievement.thumbnail ? [{ url: achievement.thumbnail }] : [],
    },
  };
}

const SuspenseContent = async ({ slug }: { slug: string }) => {
  const achievement = await getAchievementBySlug(slug);

  if (!achievement) {
    notFound();
  }

  return <AchievementDetails achievement={achievement} />;
};

const AchievementDetailsPage = async ({ params }: Props) => {
  const { slug } = await params;

  return (
    <div className="relative min-h-screen h-screen w-full text-white p-6 overflow-x-hidden overflow-y-auto">
      {/* Background Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-blue-600/10 blur-[140px] pointer-events-none" />
      <div className="fixed -bottom-20 right-0 w-[450px] h-[450px] bg-cyan-600/10 blur-[150px] pointer-events-none" />

      {/* Navigation button */}
      <ChangePageButton text="About Me" destination="/about" />

      <div className="max-w-5xl mx-auto relative z-10 pt-28 lg:pt-20 pb-24">
        <SuspenseWrapper
          fallback={
            <div className="space-y-8 animate-pulse">
              <div className="h-4 w-32 bg-white/10 rounded-md" />
              <div className="h-12 w-3/4 bg-white/10 rounded-xl" />
              <div className="w-full aspect-[16/9] bg-white/5 rounded-3xl border border-white/10" />
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                <div className="h-6 w-48 bg-white/10 rounded-lg" />
                <div className="h-4 w-full bg-white/5 rounded" />
                <div className="h-4 w-5/6 bg-white/5 rounded" />
              </div>
            </div>
          }
        >
          <SuspenseContent slug={slug} />
        </SuspenseWrapper>
      </div>
    </div>
  );
};

export default AchievementDetailsPage;
