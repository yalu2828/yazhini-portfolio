import { motion } from "framer-motion";

const timeline = [
  {
    year: "2024",
    title: "Started Engineering",
    description:
      "Began my Computer Science Engineering journey with a specialization in Cyber Security and started exploring programming fundamentals.",
  },
  {
    year: "2024",
    title: "Programming Foundations",
    description:
      "Learned Java, Python, SQL, and core programming concepts while strengthening problem-solving skills.",
  },
  {
    year: "2025",
    title: "Web Development Journey",
    description:
      "Explored HTML, CSS, JavaScript, React, and modern web development technologies.",
  },
  {
    year: "2025",
    title: "Cyber Security Internship",
    description:
      "Completed a Cyber Security Internship at ShikshaVertex and gained exposure to security concepts and best practices.",
  },
  {
    year: "2025",
    title: "Full Stack Development Internship",
    description:
      "Worked as a Full Stack Development Intern at NTCS and developed practical experience in software development.",
  },
  {
    year: "Future",
    title: "Software Engineer",
    description:
      "Preparing for placements and aiming to contribute to impactful software products and innovative solutions.",
  },
];

const Journey = () => {
  return (
    <section id="journey" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          My Journey
        </h2>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="
              bg-slate-900/70
              border
              border-slate-800
              rounded-3xl
              p-8
              "
            >
              <span className="text-cyan-400 font-bold">
                {item.year}
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {item.title}
              </h3>

              <p className="text-slate-400 mt-3">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Journey;