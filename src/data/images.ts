import heroClinic from "@/assets/hero-clinic.jpg";
import teamPhoto from "@/assets/team.jpg";
import serviceHygiene from "@/assets/service-hygiene.jpg";
import serviceAligners from "@/assets/service-aligners.jpg";
import serviceImplants from "@/assets/service-implants.jpg";
import serviceWhitening from "@/assets/service-whitening.jpg";
import serviceEmergency from "@/assets/service-emergency.jpg";
import serviceChildren from "@/assets/service-children.jpg";
import galleryReception from "@/assets/gallery-reception.jpg";

/** Maps mock data image keys to bundled assets. */
export const imageMap: Record<string, string> = {
  hero: heroClinic,
  reception: galleryReception,
  team: teamPhoto,
  hygiene: serviceHygiene,
  aligners: serviceAligners,
  implants: serviceImplants,
  whitening: serviceWhitening,
  emergency: serviceEmergency,
  children: serviceChildren,
};

export { heroClinic, teamPhoto, galleryReception };