import React from "react";
import ProjectCard from "./ProjectCard";
import admin from "../../assets/purple_admin_vue.png";
import music from "../../assets/music-player.jpg";
import weather from "../../assets/weather-app-icons.jpg";
import currency from "../../assets/currency-converter.png";

const Projects = () => {

  const projects = [
    {
      id: 1,
      image: admin,
      title: "Admin Dashboard",
      github:"https://github.com/pdpradhan31/Admin_Dashboard",
      description: "A responsive admin dashboard built with React featuring data visualization, user management, and interactive UI components for efficient workflow monitoring.",
    },
    {
      id: 2,
      image: weather,
      title: "Weather Application",
      github:"https://github.com/pdpradhan31/WeatherApp",
      description: "A weather app that provides real-time weather updates, forecasts, and location-based data using API integration with a clean and user-friendly interface.",
    },
    {
      id: 3,
      image: currency,
      title: "Currency Converter",
      github:"https://github.com/pdpradhan31/Currency_Converter",
      description: "A real-time currency converter application that fetches live exchange rates and allows users to quickly convert between multiple currencies with a simple interface.",
    },
    {
      id: 4,
      image: music,
      title: "Music Player",
      github:"https://github.com/pdpradhan31/MusicPlayer",
      description: "A modern music player with play, pause, skip, and playlist features, offering a smooth and interactive audio experience.",
    },

  ];
  return (
    <div id="Projects" className="p-10 md:p-12 text-white ">
      <h1 className="text-2xl md:text-4xl text-black font-bold">My Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            image={project.image}
            title={project.title}
            github= {project.github}
            description={project.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;