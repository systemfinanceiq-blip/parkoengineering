import team_asiedu from "@/assets/asiedu-ankomah-samuel.jpeg.asset.json";
import team_aliKofi from "@/assets/ali-kofi.jpeg.asset.json";
import team_kingsley from "@/assets/kingsley-asamoah.jpeg.asset.json";
import team_frederick from "@/assets/frederick-dwamena.jpeg.asset.json";
import team_alex from "@/assets/alex-ofori-obeng.jpeg.asset.json";
import team_bright from "@/assets/bright-kweku-nartey.jpeg.asset.json";
export const teamDefaults = [
  {
    name: "Asiedu Ankomah Samuel",
    role: "Site Supervisor",
    bio: "Site Supervisor at Parko P. Engineering Ltd., overseeing day-to-day construction operations, quality control and on-site coordination across active project sites in Accra.",
    photo: team_asiedu.url,
    email: "parkopengineering@gmail.com",
    phone: "+233593992430",
  },
  {
    name: "Ali Kofi",
    role: "Mason Foreman",
    bio: "Mason Foreman at Parko P. Engineering Ltd., leading masonry crews and ensuring blockwork, finishes and structural detail are executed to specification across project sites.",
    photo: team_aliKofi.url,
    email: "parkopengineering@gmail.com",
    phone: "+233247253905",
  },
  {
    name: "Kingsley Asamoah",
    role: "Senior Welder",
    bio: "Senior Welder at Parko P. Engineering Ltd., handling structural steelwork, fabrication and on-site welding with a sharp eye for precision and safety.",
    photo: team_kingsley.url,
    email: "parkopengineering@gmail.com",
    phone: "+233247253905",
  },
  {
    name: "Frederick Dwamena",
    role: "Finance Manager",
    bio: "Finance Manager at Parko P. Engineering Ltd., overseeing budgeting, cost control and financial reporting to keep every project on solid commercial footing.",
    photo: team_frederick.url,
    email: "parkopengineering@gmail.com",
    phone: "+233247253905",
  },
  {
    name: "Alex Ofori Obeng",
    role: "IT Support",
    bio: "IT Support at Parko P. Engineering Ltd., maintaining the company's digital tools, devices and connectivity so site and office teams stay productive.",
    photo: team_alex.url,
    email: "parkopengineering@gmail.com",
    phone: "+233247253905",
  },
  {
    name: "Bright Kweku Nartey",
    role: "Driver / Operator",
    bio: "Driver and heavy equipment operator at Parko P. Engineering Ltd., responsible for the safe transport of materials and skilled operation of machinery across project sites.",
    photo: team_bright.url,
    email: "parkopengineering@gmail.com",
    phone: "+233247253905",
  },
];
import gallery_site1 from "@/assets/parko-site-1.jpeg.asset.json";
import gallery_site2 from "@/assets/parko-site-2.jpeg.asset.json";
import gallery_team1 from "@/assets/team-site-1.jpeg.asset.json";
import gallery_team2 from "@/assets/team-site-2.jpeg.asset.json";
import gallery_clip1 from "@/assets/site-clip-1.mp4.asset.json";
import gallery_clip2 from "@/assets/site-clip-2.mp4.asset.json";
import gallery_clip3 from "@/assets/site-clip-3.mp4.asset.json";
import gallery_clip4 from "@/assets/site-clip-4.mp4.asset.json";
import gallery_clip5 from "@/assets/site-clip-5.mp4.asset.json";
import gallery_clip6 from "@/assets/site-clip-6.mp4.asset.json";
import gallery_poster1 from "@/assets/poster-1.jpg.asset.json";
import gallery_poster2 from "@/assets/poster-2.jpg.asset.json";
import gallery_poster3 from "@/assets/poster-3.jpg.asset.json";
import gallery_poster4 from "@/assets/poster-4.jpg.asset.json";
import gallery_poster5 from "@/assets/poster-5.jpg.asset.json";
import gallery_poster6 from "@/assets/poster-6.jpg.asset.json";
import gallery_scaffolding1 from "@/assets/scaffolding-1.png.asset.json";
import gallery_scaffolding2 from "@/assets/scaffolding-2.png.asset.json";
import gallery_scaffolding3 from "@/assets/scaffolding-3.png.asset.json";
import gallery_shiashie1 from "@/assets/shiashie-1.png.asset.json";
import gallery_shiashie2 from "@/assets/shiashie-2.png.asset.json";
import gallery_shiashie3 from "@/assets/shiashie-3.png.asset.json";
import gallery_shiashie4 from "@/assets/shiashie-4.png.asset.json";
import gallery_shiashieClip from "@/assets/shiashie-clip.mp4.asset.json";
import gallery_buildingClip from "@/assets/gallery-building-construction.mp4.asset.json";
import gallery_buildingPoster from "@/assets/gallery-building-construction-poster.jpg.asset.json";
import gallery_foundationClip from "@/assets/gallery-foundation-works.mp4.asset.json";
import gallery_foundationPoster from "@/assets/gallery-foundation-works-poster.jpg.asset.json";
import gallery_finishingClip from "@/assets/gallery-interior-finishing-progress.mp4.asset.json";
import gallery_finishingPoster from "@/assets/gallery-interior-finishing-progress-poster.jpg.asset.json";
import gallery_walkthroughClip from "@/assets/gallery-interior-walkthrough.mp4.asset.json";
import gallery_walkthroughPoster from "@/assets/gallery-interior-walkthrough-poster.jpg.asset.json";
export const galleryDefaults = [
  { type: "video", src: gallery_buildingClip.url, poster: gallery_buildingPoster.url, caption: "Building construction progress" },
  { type: "video", src: gallery_foundationClip.url, poster: gallery_foundationPoster.url, caption: "Foundation works in progress" },
  { type: "video", src: gallery_finishingClip.url, poster: gallery_finishingPoster.url, caption: "Interior finishing progress" },
  { type: "video", src: gallery_walkthroughClip.url, poster: gallery_walkthroughPoster.url, caption: "Interior project walkthrough" },
  { type: "image", src: gallery_shiashie1.url, caption: "Industrial building — Shiashie, East Legon" },
  { type: "image", src: gallery_shiashie2.url, caption: "Concrete pump on-site — Shiashie, East Legon" },
  { type: "image", src: gallery_shiashie3.url, caption: "Concrete mixer operations — Shiashie, East Legon" },
  { type: "image", src: gallery_shiashie4.url, caption: "Excavation works — Shiashie, East Legon" },
  { type: "video", src: gallery_shiashieClip.url, poster: gallery_shiashie1.url, caption: "Industrial build progress — Shiashie, East Legon" },
  { type: "image", src: gallery_scaffolding1.url, caption: "Scaffolding works on-site" },
  { type: "image", src: gallery_scaffolding2.url, caption: "Scaffolding assembly in progress" },
  { type: "image", src: gallery_scaffolding3.url, caption: "Scaffolding setup at project site" },
  { type: "image", src: gallery_team1.url, caption: "Site team — project handover" },
  { type: "image", src: gallery_team2.url, caption: "Parko crew on-site" },
  { type: "video", src: gallery_clip1.url, poster: gallery_poster1.url, caption: "On-site progress clip" },
  { type: "video", src: gallery_clip2.url, poster: gallery_poster2.url, caption: "Construction walkthrough" },
  { type: "video", src: gallery_clip3.url, poster: gallery_poster3.url, caption: "Site activity" },
  { type: "video", src: gallery_clip4.url, poster: gallery_poster4.url, caption: "Build progress update" },
  { type: "video", src: gallery_clip5.url, poster: gallery_poster5.url, caption: "Structural works in motion" },
  { type: "video", src: gallery_clip6.url, poster: gallery_poster6.url, caption: "Site supervision" },
  { type: "image", src: gallery_site1.url, caption: "Site supervision in progress" },
  { type: "image", src: gallery_site2.url, caption: "Structural works on-site" },
];
import portfolio_proj05Video from "@/assets/portfolio-05.mp4.asset.json";
import portfolio_proj05Poster from "@/assets/portfolio-05-poster.jpg.asset.json";
import portfolio_proj06Video from "@/assets/portfolio-06.mp4.asset.json";
import portfolio_proj06Poster from "@/assets/portfolio-06-poster.jpg.asset.json";
import portfolio_interiorVideo from "@/assets/interior-design.mp4.asset.json";
import portfolio_woodworksVideo from "@/assets/woodworks-finishing.mp4.asset.json";
import portfolio_arch3d from "@/assets/architectural-3d.png.asset.json";
import portfolio_siteDevVideo from "@/assets/site-development.mp4.asset.json";
import portfolio_siteDevPoster from "@/assets/site-development-poster.jpg.asset.json";
import portfolio_sanitaryVideo from "@/assets/sanitaryware.mp4.asset.json";
import portfolio_sanitaryPoster from "@/assets/sanitaryware-poster.jpg.asset.json";
import portfolio_equipmentVideo from "@/assets/equipment-supply.mp4.asset.json";
import portfolio_equipmentPoster from "@/assets/equipment-supply-poster.jpg.asset.json";
import portfolio_plumbingVideo from "@/assets/plumbing-fixtures.mp4.asset.json";
import portfolio_plumbingPoster from "@/assets/plumbing-fixtures-poster.jpg.asset.json";
export const portfolioDefaults = [
  { name: "Interior Design Showcase", location: "Accra", sector: "Interior Design", img: portfolio_arch3d.url, video: portfolio_interiorVideo.url, tag: "interior", year: "2025" },
  { name: "Woodworks & Finishing", location: "Accra", sector: "Woodworks & Finishing", img: portfolio_arch3d.url, video: portfolio_woodworksVideo.url, tag: "woodworks", year: "2025" },
  { name: "3D Architectural Visualization", location: "East Legon", sector: "3D Architectural", img: portfolio_arch3d.url, tag: "architectural", year: "2025" },
  { name: "Site Development Works", location: "Accra", sector: "Site Works", img: portfolio_siteDevPoster.url, video: portfolio_siteDevVideo.url, tag: "sitework", year: "2025" },
  { name: "Sanitary Ware Installation", location: "Accra", sector: "Fit-Out", img: portfolio_sanitaryPoster.url, video: portfolio_sanitaryVideo.url, tag: "fitout", year: "2025" },
  { name: "Construction Equipment Supply", location: "Accra", sector: "Equipment", img: portfolio_equipmentPoster.url, video: portfolio_equipmentVideo.url, tag: "equipment", year: "2025" },
  { name: "Plumbing Fixtures & Fittings", location: "Accra", sector: "Fit-Out", img: portfolio_plumbingPoster.url, video: portfolio_plumbingVideo.url, tag: "fitout", year: "2025" },
  { name: "Commercial Build Progress", location: "Accra", sector: "Commercial", img: portfolio_proj05Poster.url, video: portfolio_proj05Video.url, tag: "commercial", year: "2025" },
  { name: "Residential Build Progress", location: "Accra", sector: "Residential", img: portfolio_proj06Poster.url, video: portfolio_proj06Video.url, tag: "residential", year: "2025" },
  
];
