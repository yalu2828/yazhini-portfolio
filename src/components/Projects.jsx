
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaHospital,
  FaFileAlt,
  FaArrowUpRightFromSquare,
} from "react-icons/fa";

const projects = [
  {
    title: "DraftDash",
    subtitle: "Secure Document Versioning and Approval Platform",
    category: "Full Stack Development",
    tech: ["Spring Boot", "MySQL", "React", "Redux"],
    description:
      "Developed a role-based document management platform featuring document versioning and structured approval workflows.",
    features: [
      "JWT-based authentication and role-based access control",
      "Document version tracking and management",
      "Approve, reject and escalate workflows",
      "Audit logging for tracking document activities",
    ],
    icon: FaFileAlt,
    status: "Developed",
    github: "",
    demo: "",
  },
  {
    title: "Multi-Speciality Hospital Management System",
    subtitle: "Backend Application",
    category: "Backend Development",
    tech: ["Java", "Spring Boot", "MySQL", "Postman"],
    description:
      "Developed a backend application to manage hospital operations and related information through RESTful APIs.",
    features: [
      "REST API development for hospital operations",
      "Database integration using MySQL",
      "Request and response handling",
      "API endpoint testing and validation using Postman",
    ],
    icon: FaHospital,
    status: "Developed",
    github: "",
    demo: "",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
            What I've Built
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Featured Projects
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Exploring software development through practical
            applications, backend engineering and problem-solving.
          </p>
        </motion.div>

        {/* Project Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => {
            const ProjectIcon = project.icon;

            return (
              <motion.div
                key={project.title}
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
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="
                  group
                  relative
                  bg-slate-900/70
                  backdrop-blur-xl
                  border border-slate-800
                  hover:border-cyan-500/50
                  rounded-3xl
                  p-8
                  transition-all duration-300
                  overflow-hidden
                "
              >

                {/* Background Decoration */}

                <div className="
                  absolute
                  -top-20
                  -right-20
                  w-48
                  h-48
                  bg-cyan-500/5
                  rounded-full
                  blur-3xl
                  group-hover:bg-cyan-500/10
                  transition
                "/>

                {/* Icon and Category */}

                <div className="relative flex justify-between items-center mb-8">

                  <div className="
                    w-16 h-16
                    rounded-2xl
                    bg-cyan-500/10
                    border border-cyan-500/20
                    flex items-center justify-center
                  ">
                    <ProjectIcon className="text-cyan-400 text-3xl" />
                  </div>

                  <span className="
                    text-xs
                    text-emerald-400
                    border border-emerald-500/30
                    bg-emerald-500/10
                    px-4 py-2
                    rounded-full
                  ">
                    {project.status}
                  </span>

                </div>

                {/* Project Information */}

                <div className="relative">

                  <p className="text-cyan-400 text-sm font-medium mb-2">
                    {project.category}
                  </p>

                  <h3 className="text-2xl font-bold text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm mb-5">
                    {project.subtitle}
                  </p>

                  <p className="text-slate-300 leading-7 mb-6">
                    {project.description}
                  </p>

                  {/* Key Features */}

                  <h4 className="text-white font-semibold mb-4">
                    Key Features
                  </h4>

                  <ul className="space-y-3 mb-8">

                    {project.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-slate-400 text-sm"
                      >
                        <span className="text-cyan-400 mt-1">
                          ◆
                        </span>

                        <span>{feature}</span>
                      </li>
                    ))}

                  </ul>

                  {/* Technologies */}

                  <div className="flex flex-wrap gap-2 mb-8">

                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="
                          text-xs
                          text-cyan-300
                          bg-slate-800
                          border border-slate-700
                          px-3 py-2
                          rounded-lg
                        "
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

                  {/* Project Links */}

                  <div className="flex flex-wrap gap-4">

                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          flex items-center gap-2
                          bg-cyan-500
                          text-slate-950
                          font-semibold
                          px-5 py-3
                          rounded-xl
                          hover:bg-cyan-400
                          transition
                        "
                      >
                        <FaGithub />
                        GitHub
                        <FaArrowUpRightFromSquare className="text-xs" />
                      </a>
                    ) : (
                      <span className="
                        flex items-center gap-2
                        border border-slate-700
                        text-slate-500
                        px-5 py-3
                        rounded-xl
                        text-sm
                      ">
                        <FaGithub />
                        Repository Coming Soon
                      </span>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          flex items-center gap-2
                          border border-cyan-500
                          text-cyan-400
                          px-5 py-3
                          rounded-xl
                          hover:bg-cyan-500/10
                          transition
                        "
                      >
                        <FaExternalLinkAlt />
                        Live Demo
                      </a>
                    )}

                  </div>

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Projects;
