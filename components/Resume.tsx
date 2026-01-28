// Resume section with education and work experience
import React from "react";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

export default function Resume() {
  const education = [
    {
      year: "2016–2020",
      school: "Harvard University",
      degree: "B.A. and M.S. Computer Science",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ab aut commodi earum eligendi ipsum laborum maiores mollitia, optio quam quis rerum totam voluptas.",
    },
    {
      year: "2014–2016",
      school: "Helwan University",
      degree: "Bachelor Degree",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ab aut commodi earum eligendi ipsum laborum maiores mollitia.",
    },
  ];

  const experience = [
    {
      year: "2016–2022",
      company: "UI/UX Design",
      position: "Web site design",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ab aut commodi earum eligendi ipsum laborum maiores mollitia, optio quam quis rerum totam voluptas.",
    },
    {
      year: "2012–2016",
      company: "Junior Web Designers",
      position: "Product designer",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ab aut commodi earum eligendi ipsum laborum maiores mollitia.",
    },
  ];

  return (
    <section className="space-y-16">
      {/* EDUCATION */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <FaGraduationCap className="text-[#ffa500]" />
          <h3 className="text-lg font-semibold text-white">Education</h3>
        </div>

        <div className="relative space-y-10 pl-10">
          {/* Vertical Line */}
          <span className="absolute left-[3px] top-0 h-full w-px bg-neutral-700" />

          {education.map((item, index) => (
            <div key={index} className="relative">
              {/* Node */}
              <span className="absolute -left-[2px] top-2 h-3 w-3 rounded-full border border-neutral-500 bg-[#0f1311]" />

              <div className="rounded-lg border border-neutral-800 bg-[#121615] p-6">
                <p className="text-xs text-neutral-400 mb-1">{item.year}</p>
                <p className="text-sm font-semibold text-[#ffa500]">
                  {item.school}
                </p>
                <p className="text-xs text-neutral-400 mb-3">
                  {item.degree}
                </p>
                <p className="text-sm leading-relaxed text-neutral-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WORK HISTORY */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <FaBriefcase className="text-[#ffa500]" />
          <h3 className="text-lg font-semibold text-white">Work History</h3>
        </div>

        <div className="relative space-y-10 pl-10">
          {/* Vertical Line */}
          <span className="absolute left-[3px] top-0 h-full w-px bg-neutral-700" />

          {experience.map((item, index) => (
            <div key={index} className="relative">
              {/* Node */}
              <span className="absolute -left-[2px] top-2 h-3 w-3 rounded-full border border-neutral-500 bg-[#0f1311]" />

              <div className="rounded-lg border border-neutral-800 bg-[#121615] p-6">
                <p className="text-xs text-neutral-400 mb-1">{item.year}</p>
                <p className="text-sm font-semibold text-[#ffa500]">
                  {item.company}
                </p>
                <p className="text-xs text-neutral-400 mb-3">
                  {item.position}
                </p>
                <p className="text-sm leading-relaxed text-neutral-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
