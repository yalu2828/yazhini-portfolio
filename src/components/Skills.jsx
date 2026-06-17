import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaJava,
  FaPython,
  FaDatabase,
  FaGithub,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React", icon: <FaReact /> },
    ],
  },

  {
    title: "Programming",
    skills: [
      { name: "Java", icon: <FaJava /> },
      { name: "Python", icon: <FaPython /> },
    ],
  },

  {
    title: "Database",
    skills: [
      { name: "MySQL", icon: <FaDatabase /> },
      { name: "SQL", icon: <FaDatabase /> },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <FaGithub /> },
      { name: "GitHub", icon: <FaGithub /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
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
            Technical Skills
          </h2>

          <p className="text-slate-400 mt-4">
            Technologies and tools I work with.
          </p>
        </motion.div>

        {/* Categories */}

        <div
          className="
          grid
          md:grid-cols-2
          gap-8
          "
        >
          {skillCategories.map((category, index) => (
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
                duration: 0.6,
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
              <h3
                className="
                text-2xl
                font-bold
                mb-6
                bg-gradient-to-r
                from-cyan-400
                to-purple-500
                bg-clip-text
                text-transparent
                "
              >
                {category.title}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="
                    flex
                    items-center
                    gap-3
                    bg-slate-800/50
                    p-4
                    rounded-xl
                    "
                  >
                    <span className="text-cyan-400 text-xl">
                      {skill.icon}
                    </span>

                    <span>
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;