interface Skill {
  name: string;
  level: "Expert" | "Proficient" | "Familiar";
}

interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Backend & Core",
    icon: "ri-server-line",
    color: "#F46036",
    skills: [
      { name: "Java Spring Boot", level: "Expert" },
      { name: "Spring Batch", level: "Proficient" },
      { name: "NestJS", level: "Proficient" },
      { name: "REST API", level: "Expert" },
      { name: "Batch Processing", level: "Expert" },
      { name: "Background Jobs", level: "Proficient" },
    ],
  },
  {
    title: "Message Queue",
    icon: "ri-message-2-line",
    color: "#1B998B",
    skills: [
      { name: "Apache Kafka", level: "Proficient" },
      { name: "BullMQ", level: "Proficient" },
      { name: "ActiveMQ", level: "Familiar" },
    ],
  },
  {
    title: "Database",
    icon: "ri-database-2-line",
    color: "#F46036",
    skills: [
      { name: "PostgreSQL", level: "Expert" },
      { name: "Oracle DB", level: "Proficient" },
      { name: "MySQL", level: "Proficient" },
      { name: "Redis", level: "Proficient" },
      { name: "MongoDB", level: "Familiar" },
    ],
  },
  {
    title: "Frontend & Other",
    icon: "ri-code-s-slash-line",
    color: "#1B998B",
    skills: [
      { name: "Angular", level: "Proficient" },
      { name: "React.js", level: "Proficient" },
      { name: "Next.js", level: "Familiar" },
      { name: "Laravel", level: "Familiar" },
    ],
  },
];

const levelStyles: Record<string, string> = {
  Expert:
    "bg-[#F46036]/15 text-[#F46036] border border-[#F46036]/30",
  Proficient:
    "bg-[#1B998B]/15 text-[#1B998B] border border-[#1B998B]/30",
  Familiar:
    "dark:bg-white/8 bg-[#09122C]/8 dark:text-white/55 text-[#09122C]/55 border dark:border-white/15 border-[#09122C]/15",
};

export const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 dark:bg-[#0D1A3A] bg-gray-50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-[#F46036] uppercase tracking-widest mb-2">
            What I Work With
          </p>
          <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-[#09122C] mb-4">
            Skills & Technologies
          </h2>
          <div className="w-16 h-1 bg-[#F46036] mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="rounded-xl border dark:border-white/10 border-gray-200 dark:bg-[#09122C] bg-white p-6 shadow-sm hover:shadow-md hover:border-[#F46036]/30 transition-all duration-300"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${cat.color}18` }}
                >
                  <i
                    className={`${cat.icon} text-xl`}
                    style={{ color: cat.color }}
                  />
                </div>
                <h3 className="text-base font-bold dark:text-white text-[#09122C]">
                  {cat.title}
                </h3>
              </div>

              {/* Skills list */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-1.5">
                    <span className="px-3 py-1.5 text-sm font-medium rounded-lg dark:bg-white/5 bg-gray-100 dark:text-white/75 text-[#09122C]/75 border dark:border-white/8 border-gray-200">
                      {skill.name}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-md ${levelStyles[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-5 mt-10">
          {(["Expert", "Proficient", "Familiar"] as const).map((level) => (
            <div key={level} className="flex items-center gap-2">
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-md ${levelStyles[level]}`}
              >
                {level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
