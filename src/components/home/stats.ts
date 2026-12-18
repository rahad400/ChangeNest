import type { IEvent } from "@/types";

// Home page er real number gulo backend event thekei hisab hoy — fake na.
export type HomeStats = {
  totalEvents: number;
  upcomingEvents: number;
  categories: number;
  cities: number;
  volunteerSpots: number;
};

const isMeaningfulCity = (city: string): boolean =>
  city.trim().length > 0 && city.trim().length <= 40;

export const getHomeStats = (events: IEvent[], today: string): HomeStats => {
  const categoryIds = new Set<string>();
  const cities = new Set<string>();
  let upcomingEvents = 0;
  let volunteerSpots = 0;

  for (const event of events) {
    categoryIds.add(event.values.categoryId);
    if (isMeaningfulCity(event.values.city)) {
      cities.add(event.values.city.trim());
    }
    if (event.values.date >= today) upcomingEvents += 1;

    const capacity = Number(event.values.capacity);
    // Junk/test capacity (hajar hajar) bad diye realistic spot count.
    if (Number.isFinite(capacity) && capacity > 0 && capacity <= 500) {
      volunteerSpots += capacity;
    }
  }

  return {
    totalEvents: events.length,
    upcomingEvents,
    categories: categoryIds.size,
    cities: cities.size,
    volunteerSpots,
  };
};
