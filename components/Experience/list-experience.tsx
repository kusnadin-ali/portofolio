export interface ExperienceDto {
  title: string;
  company: string;
  yearRange: string;
  techStack: string[];
  highlights: string[];
}

export const EXPERIENCE_LIST: ExperienceDto[] = [
  {
    title: "Backend Software Engineer",
    company: "SMBC Indonesia",
    yearRange: "Apr 2025 – Apr 2026",
    techStack: ["Java Spring Boot", "Kafka", "Angular", "PostgreSQL"],
    highlights: [
      "Built batch-based reporting pipelines with scheduled and manual execution to process large transactional datasets efficiently.",
      "Implemented Kafka-based asynchronous processing to decouple reporting, settlement, and downstream integrations.",
      "Designed and optimized database views and stored procedures to improve reporting query performance.",
    ],
  },
  {
    title: "Backend Software Engineer",
    company: "Victoria Life Insurance",
    yearRange: "Jul 2024 – Feb 2025",
    techStack: ["NestJS", "BullMQ", "Angular", "PostgreSQL"],
    highlights: [
      "Built NestJS backend services for high-volume transactional processing and complex business calculations.",
      "Implemented batch and event-driven processing for liability calculation, reporting, and scheduled jobs.",
      "Integrated multiple systems via REST APIs using queue-based background jobs (BullMQ) for large dataset processing.",
    ],
  },
  {
    title: "Backend Software Engineer",
    company: "IST – Hibank",
    yearRange: "Jan 2024 – May 2024",
    techStack: ["Java Spring Boot", "Redis", "PostgreSQL", "JWT"],
    highlights: [
      "Implemented JWT-based authentication, authorization, and forgot-password flows.",
      "Built bulk data processing for Excel-based uploads using Apache POI.",
      "Utilized Redis for caching and backend performance optimization; monitored metrics with Micrometer.",
    ],
  },
  {
    title: "Backend Software Engineer",
    company: "IST – CIMB Speedsend",
    yearRange: "Sep 2023 – Des 2023",
    techStack: ["Java Spring Boot", "Spring Batch", "ActiveMQ", "Oracle DB"],
    highlights: [
      "Developed scheduled jobs to update overseas remittance inquiry statuses.",
      "Implemented Spring Batch processing to handle high-volume transaction updates.",
      "Integrated ActiveMQ for asynchronous email notification processing.",
    ],
  },
  {
    title: "Backend Developer (Project)",
    company: "BKAD Pemkab Bandung",
    yearRange: "Jul 2022 – Sep 2022",
    techStack: ["Laravel", "PostgreSQL"],
    highlights: [
      "Developed backend logic for asset inventory and reporting modules.",
      "Built reporting features to generate structured asset reports based on KIB classification.",
      "Implemented backend services to support asset survey input and inventory updates.",
    ],
  },
];
