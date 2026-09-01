import CityWindowCleaningPage from "../_components/CityWindowCleaningPage";

export const metadata = {
  title: "Window Cleaning Porter Ranch CA | Magic Glove Window Cleaning",
  description:
    "Get professional window cleaning in Porter Ranch from Magic Glove. Residential glass, screens, tracks, sills, hard water help, and solar panel cleaning add-ons.",
  alternates: {
    canonical: "https://www.magicglovecleaning.com/window-cleaning-porter-ranch",
  },
  openGraph: {
    title: "Window Cleaning in Porter Ranch, CA | Magic Glove",
    description:
      "Local Porter Ranch window cleaning for homes, including screens, tracks, sills, hard water help, and solar panel cleaning add-ons.",
    url: "https://www.magicglovecleaning.com/window-cleaning-porter-ranch",
    siteName: "Magic Glove Window Cleaning",
    type: "website",
  },
};

export default function PorterRanchWindowCleaningPage() {
  return (
    <CityWindowCleaningPage
      city="Porter Ranch"
      areaDescription="Porter Ranch and nearby northwest San Fernando Valley neighborhoods"
      nearbyAreas="Northridge, Granada Hills, Chatsworth, Mission Hills, and surrounding neighborhoods"
      localAngle="Porter Ranch homes often deal with hillside dust, wind-blown debris, sprinkler spots, sun-baked buildup, and large second-story windows."
    />
  );
}
