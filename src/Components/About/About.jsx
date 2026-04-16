import React from "react";
import AboutImg from "../../assets/7358653-removebg-preview.png";
import { IoArrowForward } from "react-icons/io5";
const About = () => {
  return (
    <div
      id="About"
      className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center
       bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12"
    >
      <div>
        <h2 className="text-2xl md:text-4xl font-bold">About</h2>
        <div className="md:flex flex-wrap flex-col md:flex-row items-center">
          <img className="md:h-80" src={AboutImg} alt="About img" />
          <div className="flex gap-3 py-4">
            <IoArrowForward size={30} className="mt-1" />

            <span className="w-96">
              <h1 className="text-xl md:text-2xl font-bold leading-normal">
                React Full Stack Developer
              </h1> <br />
              <p className="text-sm md:text-md leading-tight">
                I am a passionate React Full Stack Developer with hands-on
                experience in building scalable, user-friendly web applications.
                I specialize in developing dynamic front-end interfaces using
                React.js, along with robust backend services using Node.js and
                Express.js. 
              </p>
              <br />
              <p className="text-sm md:text-md leading-tight">
                With a strong foundation in JavaScript, HTML, CSS,
                and RESTful APIs, I focus on writing clean, maintainable code
                and delivering high-performance applications. I have experience
                working with databases like MongoDB/MySQL and implementing
                modern development practices such as component-based
                architecture and responsive design.
              </p>
            </span>
          </div>

          {/*  <ul>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Frontend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  Passionate React Frontend Developer with hands-on experience
                  in building dynamic, responsive web applications. Skilled in
                  React.js, JavaScript, and Tailwind CSS, I enjoy transforming
                  ideas into interactive and visually appealing user interfaces.
                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Database developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  Database Developer skilled in SQL, data modeling, and
                  performance optimization, focused on delivering reliable and
                  efficient database solutions.
                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Backend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  Backend Developer skilled in Node.js, API development, and
                  database management, focused on building scalable and
                  efficient applications.
                </p>
              </span>
            </div>
          </ul> */}
        </div>
      </div>
    </div>
  );
};

export default About;
