import { motion } from "framer-motion";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

const certifications = [
  {
    title: "Database and SQL",
    issuer: "Infosys Springboard",
    file: "/certificates/cert1.pdf",
  },
  {
    title: "Design Thinking",
    issuer: "Infosys Springboard",
    file: "/certificates/cert2.pdf",
  },
  {
    title: "Data Structures & Algorithms",
    issuer: "Infosys Springboard",
    file: "/certificates/cert3.pdf",
  },
  {
    title: "Foundations of Cyber Security",
    issuer: "Infosys Springboard",
    file: "/certificates/cert4.pdf",
  },
  {
    title: "Hack2Skill Participation",
    issuer: "Hack2Skill",
    file: "/certificates/cert5.pdf",
  },
  {
    title: "Java Programming - Level 1",
    issuer: "Infosys Springboard",
    file: "/certificates/cert6.pdf",
  },
  {
    title: "Java Programming - Level 2",
    issuer: "Infosys Springboard",
    file: "/certificates/cert7.pdf",
  },
  {
    title: "Java Programming - Level 3",
    issuer: "Infosys Springboard",
    file: "/certificates/cert8.pdf",
  },
  {
    title: "Multi-Paradigm Programming",
    issuer: "Infosys Springboard",
    file: "/certificates/cert9.pdf",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco",
    file: "/certificates/cert10.pdf",
  },
  {
    title: "Programming Fundamentals",
    issuer: "Infosys Springboard",
    file: "/certificates/cert11.pdf",
  },
  {
    title: "Project on HTML & CSS",
    issuer: "Infosys Springboard",
    file: "/certificates/cert12.pdf",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            Certifications
          </h2>

          <p className="text-slate-400 mt-4">
            Certifications and learning achievements.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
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
              <FaAward
                className="
                text-cyan-400
                text-4xl
                mb-5
                "
              />

              <h3 className="text-xl font-bold">
                {cert.title}
              </h3>

              <p className="text-slate-400 mt-2">
                {cert.issuer}
              </p>

              <button
                onClick={() =>
                  window.open(
                    cert.file,
                    "_blank"
                  )
                }
                className="
                mt-6
                flex
                items-center
                gap-2
                bg-gradient-to-r
                from-cyan-500
                to-purple-500
                px-5
                py-3
                rounded-xl
                hover:scale-105
                transition
                "
              >
                <FaExternalLinkAlt />
                View Certificate
              </button>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Certifications;