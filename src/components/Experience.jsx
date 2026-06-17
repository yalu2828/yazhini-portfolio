import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    company: "NTCS",
    role: "Full Stack Development Intern",
    duration: "2025",
    description:
      "Worked on web application development using modern technologies. Gained hands-on experience in frontend and backend development, project workflows, and software engineering practices.",
    skills: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Web Development",
    ],
  },

  {
    company: "ShikshaVertex",
    role: "Cyber Security Intern",
    duration: "2025",
    description:
      "Learned cybersecurity concepts, security best practices, risk assessment, and practical approaches to protecting digital systems.",
    skills: [
      "Cyber Security",
      "Network Security",
      "Risk Assessment",
      "Security Concepts",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: -30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            Experience
          </h2>

          <p className="text-slate-400 mt-4">
            Internships and professional learning experiences.
          </p>
        </motion.div>

        {/* Experience Cards */}

        <div className="space-y-10">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className="
              bg-slate-900/70
              backdrop-blur-xl
              border
              border-slate-800
              rounded-3xl
              p-8
              "
            >
              <div className="flex items-center gap-4 mb-4">

                <div
                  className="
                  w-14
                  h-14
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-500
                  to-purple-500
                  flex
                  items-center
                  justify-center
                  "
                >
                  <FaBriefcase />
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    {exp.role}
                  </h3>

                  <p className="text-cyan-400">
                    {exp.company}
                  </p>
                </div>

              </div>

              <p className="text-sm text-slate-500 mb-4">
                {exp.duration}
              </p>

              <p className="text-slate-300 leading-relaxed">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {exp.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="
                    px-4
                    py-2
                    rounded-full
                    bg-slate-800
                    text-sm
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;