import { motion } from "framer-motion";

const learning = [
  "Spring Boot",
  "Advanced React",
  "System Design",
  "Secure Web Development",
];

const Learning = () => {
  return (
    <section id="learning" className="py-24 px-8">
      <h2 className="text-center text-4xl font-bold mb-16">
        Currently Learning
      </h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {learning.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
            }}
            className="bg-slate-900 border border-slate-800 p-8 rounded-2xl"
          >
            <h3 className="text-cyan-400 text-xl">
              {item}
            </h3>

            <p className="text-slate-400 mt-3">
              Continuously improving knowledge and
              practical skills.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Learning;