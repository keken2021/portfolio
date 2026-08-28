import fdtImage from "../assets/fdt.jpg";
import ciudad from "../assets/Ciudad.jpg";
import periols from "../assets/periols.jpg";
import stclaire from "../assets/stclaire.png";

export interface Project {
  title: string;
  description: string;
  stack: string[];
  image: string;
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Fabric Data Transformer",
    description:
      "Developed and deployed the website for FDT, a Microsoft Fabric data transformation platform. Presented outcomes to CEO, CTO, and board-level stakeholders.",
    stack: ["Microsoft Fabric", "React Typescript", "Spark"],
    image: fdtImage,
    link: "https://dev.fdt.dev",
  },
  {
    title: "Ciudad App",
    description:
      "Capstone project featured on the official website of Cebu Technological University. A digital website and app for Barangay San Roque that streamlines all healthcare services, appointments, resident medical profiling, and inventory management",
    link: "https://www.ctu.edu.ph/2026/01/ctu-main-ccict-equips-barangay-san-roque-personnel-with-essential-digital-skills/",
    stack: ["React Typescript & Native", "Django", "PostgreSQL", "Supabase"],
    image: ciudad,
  },
  {
    title: "St. Claire School of Music & Performing Arts",
    description:
      "Developed and deployed a full-stack enrolment website for a Minglanilla performing-arts school. Parents find a program, see class times and tuition, and start Facebook Messenger with a pre-composed enquiry.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    link: "https://stclaireschool.vercel.app/",
    image: stclaire,
  },
  {
    title: "Biometric Recognition System",
    description:
      "Built a facial recognition–based biometric authentication system that provides accurate and secure access control for restricted environments.",
    stack: ["Python", "TensorFlow", "OpenCV"],
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/426786f3112915c84cedfea0168913739df0a7aa?width=1084",
  },
  {
    title: "Periols Management System",
    description:
      "A custom-built desktop business management system that enables administrators to manage employees, inventory, sales, and dashboard analytics while streamlining daily business operations.",
    stack: ["Python", "PyQt", "PostgreSQL"],
    image: periols,
  },
];
