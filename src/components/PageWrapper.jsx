import { motion } from "framer-motion";

const variants = {
  initial: { clipPath: "inset(0 100% 0 0)" },
  animate: { clipPath: "inset(0 0% 0 0)" },
  exit: { clipPath: "inset(0 0 0 100%)" },
};

export default function PageWrapper({ children }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.55, ease: [0.83, 0, 0.17, 1] }}
      style={{ position: "absolute", width: "100%" }}
    >
      {children}
    </motion.div>
  );
}