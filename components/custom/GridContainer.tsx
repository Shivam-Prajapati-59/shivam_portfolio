import React from "react";
import { Share_Tech } from "next/font/google";
import { motion } from "framer-motion";
import AboutMeCard from "./AboutMeCard";
import Image from "next/image";
import ContactCard from "./ContactCard";
import ExperienceCard from "./ExperienceCard";
import ProjectsCard from "./ProjectsCard";
import SkillsCard from "./SkillsCard";
import EducationCard from "./EducationCard";
import AchievementsCard from "./AchievementsCard";
import GithubMap from "./GithubMap";

const shareTech = Share_Tech({
  subsets: ["latin"],
  weight: "400",
});

const GridContainer = () => {
  return (
    <div
      className={`max-w-full bg-transparent w-full font-sans ${shareTech.className}`}
    >
      <div className="w-full mx-auto space-y-4 sm:space-y-6 lg:space-y-8 px-2 sm:px-4 lg:px-0">
        {/* First Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-6 md:grid-cols-10 lg:grid-cols-14 grid-rows-auto lg:grid-rows-12 gap-2 sm:gap-3 lg:gap-4 min-h-[60vh] sm:min-h-[70vh] lg:h-[90vh] lg:min-h-[700px]">
          {/* Box 1 - Header */}
          <div className="col-span-2 sm:col-span-6 md:col-span-10 lg:col-span-5 row-span-1 lg:row-span-2 p-3 sm:p-4 lg:p-6">
            <motion.p
              className="text-white font-semibold text-xl sm:text-2xl lg:text-2xl mb-1 sm:mb-2"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              こんにちは！私は〇〇です。
            </motion.p>
            <motion.h1
              className="text-4xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-wide sm:tracking-wider lg:tracking-widest text-white uppercase flex items-center justify-start break-words"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            >
              {"Shivam Prajapati".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.5 + index * 0.05,
                    ease: "easeOut",
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          {/* Box 2 - Main Content */}
          <div className="col-span-2 sm:col-span-6 md:col-span-10 lg:col-span-9 row-span-1 lg:row-span-4 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl shadow-2xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[200px] sm:min-h-[250px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/3 to-purple-600/3"></div>
            <div className="relative z-10">
              <AboutMeCard />
            </div>
          </div>

          {/* Box 3 - Image */}
          <div className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-5 row-span-1 lg:row-span-5 backdrop-blur-sm bg-white/3 border border-white/15 rounded-lg sm:rounded-xl shadow-2xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[150px] sm:min-h-[200px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/3 to-red-600/3"></div>
            <Image
              src="/new_assets/host.webp"
              alt="Call of Duty Video"
              className="w-full h-full object-cover rounded-lg scale-150 mt-15 mr-10"
              width={500}
              height={200}
              priority
            />
          </div>

          {/* Box 4 - Projects */}
          <div className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-5 row-span-2 sm:row-span-1 lg:row-span-8 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl shadow-2xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[250px] sm:min-h-[300px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/3 to-teal-600/3"></div>
            <div className="relative z-10">
              <ProjectsCard />
            </div>
          </div>

          {/* Box 5 - Experience */}
          <div className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-4 row-span-2 sm:row-span-1 lg:row-span-8 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl shadow-2xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[250px] sm:min-h-[300px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/3 to-orange-600/3"></div>
            <div className="relative z-10">
              <ExperienceCard />
            </div>
          </div>

          {/* Box 6 - Contact */}
          <div className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-5 row-span-1 lg:row-span-5 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl shadow-2xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[200px] sm:min-h-[250px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/3 to-pink-600/3"></div>
            <div className="relative z-10">
              <ContactCard />
            </div>
          </div>
        </div>

        {/* Second Grid - Creative Layout with 4 Boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-6 md:grid-cols-10 lg:grid-cols-14 grid-rows-auto lg:grid-rows-12 gap-2 sm:gap-3 lg:gap-4 min-h-[50vh] sm:min-h-[60vh] lg:h-[70vh] lg:min-h-[550px]">
          {/* Box 1 - Education */}
          <div className="col-span-2 sm:col-span-6 md:col-span-5 lg:col-span-3 row-span-1 lg:row-span-6 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl lg:rounded-2xl shadow-2xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[200px] sm:min-h-[250px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-b from-green-400/5 to-emerald-600/5"></div>
            <div className="relative z-10">
              <EducationCard />
            </div>
          </div>

          {/* Box 2 - Skills */}
          <div className="col-span-2 sm:col-span-6 md:col-span-5 lg:col-span-7 row-span-1 lg:row-span-6 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl shadow-xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[200px] sm:min-h-[250px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-600/5"></div>
            <div className="relative z-10">
              <SkillsCard />
            </div>
          </div>

          {/* Box 3 - Achievements */}
          <div className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-4 row-span-2 sm:row-span-1 lg:row-span-8 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl shadow-xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[250px] sm:min-h-[300px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-rose-500/3 to-pink-600/3"></div>
            <div className="relative z-10">
              <AchievementsCard />
            </div>
          </div>

          {/* Box 4 - GitHub Map */}
          <div className="col-span-2 sm:col-span-3 md:col-span-5 lg:col-span-10 row-span-1 lg:row-span-6 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl lg:rounded-2xl shadow-2xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[200px] sm:min-h-[250px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-blue-500/5 to-purple-600/5"></div>
            <div className="relative z-10">
              <GithubMap />
            </div>
          </div>

          {/* Timer Box */}
          <div className="col-span-2 sm:col-span-6 md:col-span-5 lg:col-span-4 row-span-1 lg:row-span-4 backdrop-blur-[1.5px] bg-white/3 border border-white/15 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl lg:rounded-2xl shadow-2xl hover:bg-white/8 transition-all duration-300 relative overflow-hidden min-h-[150px] sm:min-h-[200px] lg:min-h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-orange-600/5"></div>
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 h-full">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]">
                <span className="jp">さよなら</span>
                <span className="en">Reebot.</span>
              </h1>
              <Image
                src="/new_assets/ghostcool-Photoroom.webp"
                alt="Samurai Ghost"
                className="h-[170px] w-auto object-contain drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]"
                width={150}
                height={150}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GridContainer;
