import React from "react";
import AnimatedIcons from "./AnimatedIcons";
import CompanyInfo from "./CompanyInfo";

const Experience = () => {
  return (
    <div id="Experience" className="p-5 md:p-12">
      <h1 className="text-2xl md:text-4xl text-black font-bold">Experience</h1>
      <div className="flex flex-wrap items-center justify-around">
        <AnimatedIcons />
        <CompanyInfo />
      </div>
    </div>
  );
};

export default Experience;
