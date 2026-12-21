
export interface Project {
  number: string;
  title: string;
  category: string;
  status: string;
  description: string;
  role: string;
  technologies: string[];
 links?: {
  label: string;
  url: string;
}[];
}

export const projects: Project[] = [
  {
    number: "01",
    title: "GrubnBite",
    category: "Food delivery platform",
    status: "Ongoing",
    description:
      "A multi-role food delivery platform designed to connect customers, restaurants and delivery drivers through integrated ordering, payment and delivery workflows.",
    role:
      "Developer and Technical Team Coordinator. Contributing to application development, API functionality, database integration and third-party service integrations.",
    technologies: [
      "C#",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "React Native",
      "Expo",
      "PostgreSQL",
      "Supabase",
      "Yoco API",
      "Google Maps API",
    ],
    links: [
  {
    label: "Visit website",
    url: "https://grubnbite.com",
  },
  {
    label: "Source code",
    url: "https://github.com/Mega-X-Industries/GrabnBite",
  },
],
  },
  {
    number: "02",
    title: "DIBA Bookings",
    category: "Booking management system",
    status: "Ongoing",
    description:
      "A conference centre booking system designed to manage reservations, approval decisions, booking history and automated email acknowledgements.",
    role:
      "Full-stack developer. Working across the user interface, API and database, including booking workflows and application troubleshooting.",
    technologies: [
      "React",
      "Bootstrap",
      "C#",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "Microsoft SQL Server",
    ],
  },
];
