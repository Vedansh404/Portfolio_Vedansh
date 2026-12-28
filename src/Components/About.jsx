import { motion } from "framer-motion";
import aboutImg from "../assets/vedu.jpg";

function About() {
  return (
    <div className="border-b border-neutral-900 pb-4">
      <motion.h1
        className="my-16 text-center text-4xl text-zinc-300"
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        id="about"
      >
        <span className="text-lime-500">A</span>bout{" "}
        <span className="text-lime-500">M</span>e
      </motion.h1>

      <div className="flex flex-wrap">
        {/* Profile Image */}
        <motion.div
          className="w-full lg:w-1/2 lg:p-8"
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center">
            <img
              className="object-cover shadow-2xl rounded-full w-96 h-96
              md:mb-14 border border-zinc-700"
              src={aboutImg}
              alt="Vedansh - Software Engineer"
            />
          </div>
        </motion.div>

        {/* About Content */}
        <motion.div
          className="w-full lg:w-1/2"
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-center lg:justify-start">
            <p
              className="text-lg md:text-xl mb-1 text-gray-400
              my-2 max-w-xl py-6 max-md:w-3/4 leading-relaxed"
            >
              I'm a{" "}
              <span className="font-bold text-lime-500">
                Software Engineer at Deloitte USI
              </span>
              , passionate about building scalable, efficient, and user-focused
              web applications. I work on enterprise-level applications for a
              US-based client, contributing to both frontend and backend
              development.
              <br />
              <br />
              My current technology stack includes{" "}
              <span className="font-bold text-lime-500">
                React.js, TypeScript, Java, and Spring Boot
              </span>
              , with hands-on experience in{" "}
              <span className="font-bold text-lime-500">
                Zustand and Microfrontend architecture
              </span>
              . I focus on developing reusable UI components, integrating REST
              APIs, maintaining clean code standards, and building seamless
              application workflows.
              <br />
              <br />I enjoy solving complex engineering problems, exploring
              system design, and continuously improving my technical skills.
              Beyond development, I'm always curious about emerging technologies
              and enjoy turning ideas into practical solutions.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;
