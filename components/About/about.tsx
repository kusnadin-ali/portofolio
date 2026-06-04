const stats = [
  { value: "2+", label: "Years Experience", icon: "ri-time-line" },
  { value: "5", label: "Companies", icon: "ri-building-line" },
  { value: "10+", label: "Technologies", icon: "ri-code-s-slash-line" },
];

const highlights = [
  "Java Spring Boot",
  "NestJS",
  "Kafka",
  "PostgreSQL",
  "REST API",
  "BullMQ",
];

export const About = () => {
  return (
    <section
      id="about"
      className="py-20 dark:bg-[#0D1A3A] bg-gray-50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-[#F46036] uppercase tracking-widest mb-2">
            Get to know me
          </p>
          <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-[#09122C] mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-[#F46036] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-5">
            <h3 className="text-2xl font-bold dark:text-white text-[#09122C]">
              Backend-Focused Software Engineer
            </h3>
            <p className="dark:text-white/70 text-[#09122C]/70 leading-relaxed">
              I&apos;m a backend-focused engineer with 2+ years of professional
              experience building data-intensive systems, batch processing
              pipelines, and API-based integrations across enterprise-scale
              environments.
            </p>
            <p className="dark:text-white/70 text-[#09122C]/70 leading-relaxed">
              My work spans from designing and optimizing database views and
              stored procedures to implementing Kafka-based asynchronous
              processing, message queues, and scheduled background jobs.
              I&apos;m experienced in handling reporting pipelines and
              resolving production issues through deep log analysis and error
              tracing.
            </p>
            <p className="dark:text-white/70 text-[#09122C]/70 leading-relaxed">
              While primarily focused on the backend, I&apos;m comfortable
              collaborating with frontend teams and have hands-on experience
              building features consumed by Angular-based and React.js
              applications.
            </p>

            {/* Highlight tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {highlights.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm font-medium rounded-full border border-[#1B998B]/40 text-[#1B998B] bg-[#1B998B]/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-1 gap-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-6 p-6 rounded-xl dark:bg-[#09122C] bg-white border dark:border-white/10 border-gray-200 shadow-sm hover:shadow-md hover:border-[#F46036]/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#F46036]/10 flex items-center justify-center flex-shrink-0">
                  <i className={`${stat.icon} text-2xl text-[#F46036]`} />
                </div>
                <div>
                  <p className="text-4xl font-extrabold text-[#F46036]">
                    {stat.value}
                  </p>
                  <p className="text-sm dark:text-white/55 text-[#09122C]/55 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
