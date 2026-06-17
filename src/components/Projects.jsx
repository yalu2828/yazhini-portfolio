import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    tech: "React • Tailwind CSS",
    description:
      "A responsive personal portfolio showcasing skills, projects, and experience.",
  },
  {
    title: "Website Clone Project",
    tech: "HTML • CSS • JavaScript",
    description:
      "Recreated an existing website to improve frontend development skills.",
  },
  {
    title: "Complaint Management System",
    tech: "React • Node.js • MySQL",
    description:
      "A platform to register, manage, and track complaints efficiently.",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-8">
      <h2 className="text-center text-4xl font-bold mb-16">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden"
          >
            <div className="h-48 bg-slate-800 flex items-center justify-center">
              <span className="text-slate-500">
                Project Image
              </span>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-cyan-400">
                {project.title}
              </h3>

              <p className="text-sm text-slate-400 mt-2">
                {project.tech}
              </p>

              <p className="mt-4 text-slate-300">
                {project.description}
              </p>

              <div className="flex gap-3 mt-6">
                <button className="bg-cyan-500 px-4 py-2 rounded-lg">
                  GitHub
                </button>

                <button className="border border-cyan-500 px-4 py-2 rounded-lg">
                  Demo
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;