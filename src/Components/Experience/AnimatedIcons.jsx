import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";
import { SiTailwindcss, SiMongodb } from "react-icons/si";

const icons = [
  { icon: <FaReact />, color: "#61DBFB" },
  { icon: <FaNodeJs />, color: "#68A063" },
  { icon: <SiTailwindcss />, color: "#61DBFB" },
  { icon: <SiMongodb />, color: "#47A248" },
  { icon: <FaHtml5 />, color: "#E34C26" },
  { icon: <FaCss3Alt />, color: "#264de4" },
  { icon: <FaJs />, color: "#F0DB4F" },
];

// container animation
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

// each icon animation
const item = {
  hidden: { opacity: 0, y: 60, scale: 0.5 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
    },
  },
};

export default function AnimatedIcons() {
  return (
    <div className="flex items-center justify-center">
      {/* scroll down spacer */}
      <div className="text-center">

        <motion.div
          className="flex gap-10 text-6xl justify-center"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {icons.map((itemData, index) => (
            <motion.div
              key={index}
              variants={item}
              style={{ color: itemData.color }}
              whileHover={{ scale: 1.3, rotate: 10 }}
            >
              {itemData.icon}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}