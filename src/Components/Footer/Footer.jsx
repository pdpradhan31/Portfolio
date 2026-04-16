import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = ({ footerRef }) => {
  return (
    <motion.footer ref={footerRef}>
      <div
        id="Footer"
        className="flex justify-around bg-[#465697] text-black p-10 md:p-12 items-center"
      >
        <div>
          <h1 className="text-2xl md:text-6xl font-bold">Contact</h1>
          <h3 className="text-sm md:text-2xl font-normal">
            Feel Free To reach out!
          </h3>
        </div>

        <ul className="text-sm md:text-xl">
          <li className="flex gap-1 items-center">
            <MdOutlineEmail size={20} />
            pdpradhan31@gmail.com
          </li>
          <li className="flex gap-1 items-center">
            <CiLinkedin />
            www.linkedin.com/in/pdpradhan
          </li>
          <li className="flex gap-1 items-center">
            <FaGithub />
            https://github.com/pdpradhan31
          </li>
        </ul>
      </div>
    </motion.footer>
  );
};

export default Footer;
