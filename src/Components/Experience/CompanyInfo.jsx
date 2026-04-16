import React from "react";
import { FaBuilding } from "react-icons/fa";

const CompanyInfo = () => {
  return (
    <div>
      <div className="flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4 items-center">
        <FaBuilding color="#4285F4" size={50} />
        <span className="text-white">
          <h2 className="leading-tight">
            Software Developer , Helia Photonics
          </h2>
          <p className="text-sm leading-tight font-thin">
            Nov. 2022 - Apr. 2024
          </p>
          <ul className="text-sm p-2">
            <li>
              - Actively participated in code reviews, providing constructive
              feedback and ensuring adherence to coding
            </li>
            <li>
              - Developed secure RESTful APIs using Node.js, ensuring reliable
              data transmission and authentication.
            </li>
          </ul>
        </span>
      </div>
      <div className="flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg  p-4 items-center">
        <FaBuilding color="#E50914" size={50} />
        <span className="text-white">
          <h2 className="leading-tight">Software Engineer, Inovaare</h2>
          <p className="text-sm leading-tight font-thin">
            July. 2021 - Oct.2022
          </p>
          <ul className="text-sm p-2">
            <li>
              - In a collaborative team, played a key role in BI project using
              React Js, High chart, and JavaScript.
            </li>
            <li>
              - Achieved a 98% code coverage rate through comprehensive testing
              practices, ensuring software reliability
            </li>
          </ul>
        </span>
      </div>
      <div className="flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg  p-4 items-center">
        <FaBuilding color="#FF9900" size={50} />
        <span className="text-white">
          <h2 className="leading-tight">Software Engineer Intern, Quotus</h2>
          <p className="text-sm leading-tight font-thin">Jan 2021 - May 2021</p>
          <ul className="text-sm p-2">
            <li>
              - Designed and built scalable APIs to increase development
              workflow.
            </li>
            <li>
              - Modified existing software to upgrade interfaces and elevate
              performance.
            </li>
          </ul>
        </span>
      </div>
    </div>
  );
};

export default CompanyInfo;
