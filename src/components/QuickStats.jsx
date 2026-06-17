import { motion } from "framer-motion";

const stats = [
  {
    value: "2",
    label: "Internships",
  },
  {
    value: "3+",
    label: "Projects",
  },
  {
    value: "5+",
    label: "Certifications",
  },
  {
    value: "10+",
    label: "Technologies",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

const QuickStats = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
          text-center
          text-4xl
          md:text-5xl
          font-bold
          mb-16
          "
        >
          Quick Overview
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="
          grid
          sm:grid-cols-2
          lg:grid-cols-4
          gap-8
          "
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -12,
                scale: 1.05,
              }}
              className="
              relative
              bg-slate-900/70
              backdrop-blur-xl
              border
              border-slate-800
              rounded-3xl
              p-10
              text-center
              overflow-hidden
              "
            >
              {/* Glow */}

              <div
                className="
                absolute
                inset-0
                opacity-0
                hover:opacity-100
                transition
                duration-500
                bg-gradient-to-r
                from-cyan-500/10
                to-purple-500/10
                "
              />

              <h3
                className="
                relative
                text-5xl
                font-black
                bg-gradient-to-r
                from-cyan-400
                to-purple-500
                bg-clip-text
                text-transparent
                "
              >
                {stat.value}
              </h3>

              <p
                className="
                relative
                mt-4
                text-slate-300
                text-lg
                "
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default QuickStats;