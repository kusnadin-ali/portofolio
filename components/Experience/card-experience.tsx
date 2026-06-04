import { ExperienceDto } from "./list-experience";

type CardExpProps = {
  data: ExperienceDto;
};

export const CardExp = ({ data }: CardExpProps) => {
  return (
    <div className="rounded-xl border dark:border-white/10 border-gray-200 dark:bg-[#09122C] bg-white p-6 shadow-sm hover:shadow-md hover:border-[#F46036]/40 transition-all duration-300 max-w-xl w-full">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg font-bold dark:text-white text-[#09122C] mb-0.5">
          {data.title}
        </h3>
        <p className="text-[#F46036] font-semibold text-base">{data.company}</p>
        <p className="text-sm dark:text-white/45 text-[#09122C]/45 mt-1 flex items-center gap-1.5">
          <i className="ri-calendar-line" />
          {data.yearRange}
        </p>
      </div>

      {/* Highlights */}
      <ul className="space-y-2 mb-4">
        {data.highlights.map((point, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm dark:text-white/65 text-[#09122C]/65 leading-relaxed"
          >
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1B998B] flex-shrink-0" />
            {point}
          </li>
        ))}
      </ul>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2">
        {data.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-xs font-medium rounded-full bg-[#1B998B]/10 text-[#1B998B] border border-[#1B998B]/25"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};
