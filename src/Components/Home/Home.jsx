import React from "react";
import avatarImg from "../../assets/7358602-removebg-preview.png";
import TextChange from "../../TextChange";
import { motion } from "framer-motion";

function Home({ footerRef }) {
  const handleClick = () => {
    footerRef.current.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="text-black flex w-full justify-between items-start p-10 md:p-20">
      <div className="md:w-2/4 md:pt-10">
        <h1 className="text-3xl md:text-6xl font-bold flex-leading-narmal tracking-tighter">
          <TextChange />
        </h1>
        <p className="text-sm md:text-2xl tracking-tight">
          a Full Stack Developer. I build fast, responsive, and user-focused
          application - and I'm excited to create impactfull solutions.
        </p>
        <motion.button
          className="mt-5 md:md-10 text-black py-02 px-3 text-sm md:text-lg md:py-2 md:px-4
        hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]"
          onClick={handleClick}
        >
          Contact Me
        </motion.button>
      </div>
      <div>
        <img className="" src={avatarImg} alt="" />
      </div>
    </div>
  );
}

export default Home;
