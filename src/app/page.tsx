import type { Metadata } from "next";
import { fetchAllEvents } from "@/app/lib/events";
import Banner from "@/components/Banner";
import CommunityStories from "@/components/home/CommunityStories";
import DiscoverCauses from "@/components/home/DiscoverCauses";
import Faq from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";
import HomeEvents from "@/components/home/HomeEvents";
import { HomeSearchProvider } from "@/components/home/HomeSearch";
import HowItWorks from "@/components/home/HowItWorks";
import ImpactStats from "@/components/home/ImpactStats";
import { getHomeStats } from "@/components/home/stats";

export const metadata: Metadata = {
  title: "ChangeNest — Together We Grow. Together We Change.",
  description:
    "Discover local volunteer events, meet people who care, and turn a few free hours into real change in your community with ChangeNest.",
};

// Home page: ekbar-i real event data fetch hoy (5 min cache), sob section setai use kore.
export default async function Home() {
  const { events, failed } = await fetchAllEvents();
  const today = new Date().toISOString().slice(0, 10);
  const stats = getHomeStats(events, today);

  return (
    <main className="home-theme bg-canvas">
      <HomeSearchProvider>
        <Banner stats={stats} />
        <HomeEvents events={events} failed={failed} />
      </HomeSearchProvider>

      <HowItWorks />
      <ImpactStats stats={stats} />
      <DiscoverCauses />
      <CommunityStories />
      <Faq />
      <FinalCta />
    </main>
  );
}
