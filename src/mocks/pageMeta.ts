export interface PageMeta {
  title: string;
  description: string;
}

export const SITE_URL = "https://www.uatravelsandtours.com";

export const notFoundMeta: PageMeta = {
  title: "Page Not Found | UA Travels & Tours",
  description: "The page you are looking for could not be found.",
};

// One entry per route in src/router/config.tsx. The build writes an HTML file for
// each entry, so a route missing from this list is served with a 404 status.
export const pageMeta: Record<string, PageMeta> = {
  "/": {
    title: "UA Travels & Tours | Travel Agency in Karachi, Pakistan",
    description: "Family-run travel agency in Karachi with 30+ years of experience. International packages, visa assistance, hotel bookings, flight deals and group tours.",
  },
  "/customised-packages": {
    title: "Customised Travel Packages | UA Travels & Tours",
    description: "Expert planned itineraries built around your personality, pace, and interests by UA Travels & Tours, Karachi.",
  },
  "/global-tours": {
    title: "Global Tours | UA Travels & Tours",
    description: "Curated small-group tours to unforgettable destinations. 8 to 15 people, so every experience feels personal.",
  },
  "/hotel-bookings": {
    title: "Hotel Bookings | UA Travels & Tours",
    description: "Hotels booked through exclusive partner portals and long-standing relationships, for better rates, added benefits, and the right locations.",
  },
  "/flight-deals": {
    title: "Flight Deals | UA Travels & Tours",
    description: "We book flights through Sabre GDS, the professional airline system, giving you more fares, routes, and flexibility.",
  },
  "/group-tours": {
    title: "Group Tours | UA Travels & Tours",
    description: "Carefully researched group journeys to places most travellers never find. No crowded itineraries and no tourist traps.",
  },
  "/visa-assistance": {
    title: "Visa Assistance in Karachi | UA Travels & Tours",
    description: "Visa guidance based on your passport strength, travel history, and destination, so you apply with confidence, not guesswork.",
  },
  "/support-service": {
    title: "24/7 Travel Support | UA Travels & Tours",
    description: "Our travel advisors are available around the clock. Someone who knows your trip and can act on your behalf immediately.",
  },
  "/travel-insurance": {
    title: "Travel Insurance | UA Travels & Tours",
    description: "Embassy-recognised travel insurance arranged quickly and correctly, before it becomes a problem.",
  },
  "/about-us": {
    title: "About Us | UA Travels & Tours",
    description: "A family-run travel business in Karachi shaped by decades of real industry experience and long-term relationships.",
  },
  "/tomorrowland-packages": {
    title: "Tomorrowland Packages | UA Travels & Tours",
    description: "The Tomorrowland experience with UA Travels & Tours. View our festival travel packages.",
  },
  "/full-moon-festival-thailand-2026": {
    title: "Thailand Full Moon Festival 2026 | UA Travels & Tours",
    description: "Thailand Full Moon Festival 2026 travel package with UA Travels & Tours. View the package and itinerary.",
  },
};
