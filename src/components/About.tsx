import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-card" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold mb-2 block">
            About Me
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-blue-light rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">Education</h3>
                  <p className="text-muted-foreground">Current Studies</p>
                </div>
              </div>

              <h4 className="font-semibold text-lg mb-2">
                B.E. Computer Science & Engineering
              </h4>
              <p className="text-primary font-medium mb-4">
                Focus on UI/UX Design
              </p>

              <div className="space-y-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Dhanalakshmi College of Engineering</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>3rd Year Student</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a UI/UX designer who enjoys turning ideas into clean,
              user-friendly interfaces. I focus on usability, consistency, and
              thoughtful details that make products feel effortless.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Over the last 2 years, I've worked as a freelance designer and
              completed 10+ projects, collaborating closely with clients to
              understand goals, design flows, and deliver polished screens.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 bg-background rounded-xl">
                <div className="font-display text-3xl font-bold text-primary">
                  2+
                </div>
                <div className="text-sm text-muted-foreground">
                  Years Freelance
                </div>
              </div>
              <div className="text-center p-4 bg-background rounded-xl">
                <div className="font-display text-3xl font-bold text-primary">
                  10+
                </div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center p-4 bg-background rounded-xl">
                <div className="font-display text-3xl font-bold text-primary">
                  UI/UX
                </div>
                <div className="text-sm text-muted-foreground">Design Focus</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
