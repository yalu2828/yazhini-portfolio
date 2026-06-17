import { motion } from "framer-motion";
import { FaFilePdf } from "react-icons/fa";

const Resume = () => {
  return (
    <section id="resume" className="py-24 px-8">
      <h2 className="text-center text-4xl font-bold mb-16">
        Resume
      </h2>

      <motion.div
        whileHover={{
          scale: 1.02,
        }}
        className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-10"
      >
        <div className="grid md:grid-cols-2 gap-8">

          <div>
            <h3 className="text-2xl font-bold text-cyan-400 mb-6">
              Professional Snapshot
            </h3>

            <ul className="space-y-4 text-slate-300">
              <li>✓ B.E CSE (Cyber Security)</li>
              <li>✓ 2 Internship Experiences</li>
              <li>✓ Multiple Certifications</li>
              <li>✓ Full Stack Development Skills</li>
              <li>✓ Problem Solving Mindset</li>
            </ul>
          </div>

          <div className="flex flex-col justify-center items-center">
            <FaFilePdf
              size={90}
              className="text-red-500 mb-6"
            />

            <button
              className="bg-cyan-500 px-8 py-3 rounded-xl hover:bg-cyan-600 transition"
            >
              View Resume
            </button>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Resume;