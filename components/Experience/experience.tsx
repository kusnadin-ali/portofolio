import { CardExp } from "./card-experience";
import { EXPERIENCE_LIST } from "./list-experience";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 dark:bg-[#09122C] bg-white transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-[#F46036] uppercase tracking-widest mb-2">
            My Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-[#09122C] mb-4">
            Work Experience
          </h2>
          <div className="w-16 h-1 bg-[#F46036] mx-auto rounded-full" />
          <p className="text-base dark:text-white/55 text-[#09122C]/55 max-w-2xl mx-auto mt-4">
            My professional journey building scalable backend systems across
            multiple enterprise environments.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F46036] via-[#1B998B] to-[#F46036] md:-translate-x-1/2" />

          <div className="space-y-10">
            {EXPERIENCE_LIST.map((exp, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className="relative flex flex-col md:flex-row gap-6"
                >
                  {/* Left slot (desktop) */}
                  <div className="hidden md:flex md:w-1/2 justify-end">
                    {isLeft && (
                      <div className="w-full pr-10">
                        <CardExp data={exp} />
                      </div>
                    )}
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-6 z-10">
                    <div className="w-4 h-4 rounded-full bg-[#F46036] border-4 dark:border-[#09122C] border-white shadow-md" />
                  </div>

                  {/* Right slot (desktop) */}
                  <div className="hidden md:flex md:w-1/2 justify-start">
                    {!isLeft && (
                      <div className="w-full pl-10">
                        <CardExp data={exp} />
                      </div>
                    )}
                  </div>

                  {/* Mobile: always left with indent */}
                  <div className="md:hidden pl-10 w-full">
                    <CardExp data={exp} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
