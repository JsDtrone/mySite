import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faVk,
  faTelegram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";

function Foter() {
  const VkAnimation = {
    hidden: {
      x: -300,
      y: 0,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: { delay: custom * 0.2 },
    }),
  };
  const TgAnimation = {
    hidden: {
      x: 0,
      y: 100,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: { delay: custom * 0.2 },
    }),
  };
  const WaAnimation = {
    hidden: {
      x: 300,
      y: 0,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: { delay: custom * 0.2 },
    }),
  };
  return (
    <motion.footer
      viewport={{ amount: 0.1, once: true }}
      initial="hidden"
      whileInView="visible"
      className="bg-white-me pt-12 pb-8"
      id="contacts"
    >
      <motion.h1
        variants={VkAnimation}
        custom={2}
        className="text-transparents redToOPurple font-bold my-5  pt-2  text-center text-footer text-balance"
      >
        Связаться с разработчиками
      </motion.h1>
      <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center justify-center ">
        <ul className="flex flex-wrap items-center justify-center mt-6 md:mt-3 text-sm font-medium text-gray-500 dark:text-gray-400 ">
          <motion.li variants={VkAnimation} custom={2}>
            <a
              href="https://vk.com/id574674904"
              className="mr-4 hover:underline md:mr-6 n  "
            >
              <FontAwesomeIcon
                className=" font-size-icon ms-2 ps-2 my-5 py-5  text-dark  color-link  "
                icon={faVk}
              />
            </a>
          </motion.li>
          <motion.li variants={TgAnimation} custom={2}>
            <a
              href="https://t.me/Dtron39"
              className="hover:underline  color-link"
            >
              <FontAwesomeIcon
                className=" font-size-icon me-2 p-2 my-5 py-5  text-dark color-link "
                icon={faTelegram}
              />
            </a>
          </motion.li>
          <motion.li variants={WaAnimation} custom={2}>
            <a
              href="https://wa.me/+79992555239"
              className="hover:underline  color-link"
            >
              <FontAwesomeIcon
                className=" font-size-icon mx-2 p-2 my-5 py-5  text-dark color-link "
                icon={faWhatsapp}
              />
            </a>
          </motion.li>
        </ul>
      </div>
    </motion.footer>
  );
}

export default Foter;
