import type { IEvent } from "@/types";
import CategoryGrid from "./CategoryGrid";
import EventSearch from "./EventSearch";
import UpcomingEvents from "./UpcomingEvents";

type HomeEventsProps = {
  events: IEvent[];
  failed: boolean;
};

// Search, categories, events — ek-i real data theke, extra fetch na.
const HomeEvents = ({ events, failed }: HomeEventsProps) => {
  return (
    <>
      <EventSearch events={events} />
      <CategoryGrid events={events} />
      <UpcomingEvents events={events} failed={failed} />
    </>
  );
};

export default HomeEvents;
