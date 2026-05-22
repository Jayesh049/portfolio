import { motion } from 'framer-motion';
import { styles } from '../styles';
import { staggerContainer } from '../utils/motion';

const SectionWrapper = (Component, idName, options = {}) =>
    function HOC() {
        const { fullBleed = false } = options;
        return (
            <motion.section
                variants={staggerContainer(0.12, 0.05)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.08, margin: "0px 0px 120px 0px" }}
                className={
                    fullBleed
                        ? "relative z-0 w-full"
                        : `${styles.padding} max-w-7xl mx-auto relative z-0`
                }
            >
                <span className="hash-span" id={idName}>
                    &nbsp;
                </span>
               <Component /> 
            </motion.section>
        )
    }

export default SectionWrapper;