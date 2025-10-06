import { FileText, Github, Linkedin, Mail, Twitter } from "lucide-react";
import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { SOCIAL_LINKS } from "@/lib/constants";

const ContactCard = () => {
  const socialLinks = useMemo(
    () => [
      {
        icon: Linkedin,
        href: SOCIAL_LINKS.LINKEDIN,
        color: "text-blue-400",
        hoverColor: "hover:text-blue-300",
        label: "LinkedIn",
      },
      {
        icon: Twitter,
        href: SOCIAL_LINKS.TWITTER,
        color: "text-blue-400",
        hoverColor: "hover:text-blue-300",
        label: "Twitter/X",
      },
      {
        icon: Github,
        href: SOCIAL_LINKS.GITHUB,
        color: "text-blue-400",
        hoverColor: "hover:text-blue-300",
        label: "GitHub",
      },
      {
        icon: FileText,
        href: SOCIAL_LINKS.RESUME,
        color: "text-green-500",
        hoverColor: "hover:text-green-400",
        label: "Resume",
        isResume: true,
      },
    ],
    []
  );

  return (
    <motion.div
      className="w-full h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <motion.div
          className="flex items-center gap-2 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            className="w-9 h-9 rounded-full bg-purple-300 flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Mail className="w-5 h-5 text-purple-800" strokeWidth={2.5} />
          </motion.div>
          <motion.h3
            className="text-4xl font-extrabold text-gray-50 tracking-wider"
            style={{
              textShadow:
                "0 0 8px rgba(124,58,237,0.6), 0 2px 12px rgba(124,58,237,0.18), 1px 1px 2px rgba(0,0,0,0.6)",

              filter: "contrast(1.3) brightness(1.2)",
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Contact :
          </motion.h3>
        </motion.div>

        <motion.div
          className="flex-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.p
            className="text-white"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            I'm always open to new opportunities and collaborations. Feel free
            to reach out via email or through my social media channels!
          </motion.p>
        </motion.div>

        {/* Contact Details */}
        <motion.div
          className="space-y-4 mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div
            className="flex items-center gap-4"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <motion.div
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
            >
              <Mail className="w-6 h-6 text-blue-500" />
            </motion.div>
            <motion.span
              className="text-lg text-white"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              workshivam00@gmail.com
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Social Media Links */}
        <motion.div
          className="mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <motion.p
              className="text-white"
              whileHover={{ x: 2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Find me on social media:
            </motion.p>
            {socialLinks.map((social, index) => (
              <motion.span
                key={index}
                className="text-lg text-white relative group"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: 0.7 + index * 0.1,
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
                whileHover={{
                  scale: 1.2,
                  rotate: 5,
                  y: -3,
                }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block ${social.isResume ? "relative" : ""}`}
                  whileHover={{ rotate: -5 }}
                  transition={{ type: "spring", stiffness: 600, damping: 15 }}
                >
                  <social.icon
                    className={`w-6 h-6 ${social.color} ${
                      social.hoverColor
                    } transition-colors duration-200 ${
                      social.isResume ? "animate-pulse" : ""
                    }`}
                  />
                  {social.isResume && (
                    <motion.span
                      className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [1, 0.8, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </motion.a>
                {/* Tooltip */}
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-400 dark:bg-gray-700 text-white text-xs px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-10 shadow-lg border border-gray-700 dark:border-gray-600">
                  {social.label}
                </span>
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ContactCard;
