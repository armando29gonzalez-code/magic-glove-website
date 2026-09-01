import CityWindowCleaningPage from "../_components/CityWindowCleaningPage";

export const metadata = {
  title: "Window Cleaning Rancho Cucamonga CA | Magic Glove Window Cleaning",
  description:
    "Get professional window cleaning in Rancho Cucamonga from Magic Glove. Residential glass, screens, tracks, sills, hard water help, and solar panel cleaning add-ons.",
  alternates: {
    canonical: "https://www.magicglovecleaning.com/window-cleaning-rancho-cucamonga",
  },
  openGraph: {
    title: "Window Cleaning in Rancho Cucamonga, CA | Magic Glove",
    description:
      "Local Rancho Cucamonga window cleaning for homes, including screens, tracks, sills, hard water help, and solar panel cleaning add-ons.",
    url: "https://www.magicglovecleaning.com/window-cleaning-rancho-cucamonga",
    siteName: "Magic Glove Window Cleaning",
    type: "website",
  },
};

export default function RanchoCucamongaWindowCleaningPage() {
  return (
    <CityWindowCleaningPage
      city="Rancho Cucamonga"
      areaDescription="Rancho Cucamonga and nearby Inland Empire neighborhoods"
      nearbyAreas="Alta Loma, Etiwanda, Upland, Ontario, Fontana, and surrounding neighborhoods"
      localAngle="Rancho Cucamonga homes often deal with Inland Empire dust, wind, pollen, sprinkler hard water spots, and large second-story windows."
    />
  );
}
