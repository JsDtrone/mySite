import React from "react";
import { motion } from "framer-motion";

function Card() {
  const updateCursor = ({ x, y }) => {
    document.documentElement.style.setProperty("--x", x);
    document.documentElement.style.setProperty("--y", y);
  };

  document.body.addEventListener("pointermove", updateCursor);
  const CardLAnimation = {
    hidden: {
      x: -400,
      y: 0,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: { type: "easyOut", delay: custom * 0.2, duration: 0.8 },
    }),
  };
  const CardRAnimation = {
    hidden: {
      x: 400,
      y: 0,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: { type: "easyOut", delay: custom * 0.2, duration: 0.8 },
    }),
  };
  const textAnimation = {
    hidden: {
      x: 0,
      y: -200,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: { type: "easyinout", delay: custom * 0.2, duration: 0.6 },
    }),
  };
  const LogoAnimation = {
    hidden: {
      x: 0,
      y: -200,
      opacity: 1,
    },
    visible: (custom, duration) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: "easyinout",
        delay: custom * 0.2,
        duration: 0.6,
      },
    }),
  };
  return (
    <div>
      <header className="fixed inset-x-0 top-0 z-50">
        <nav
          className="flex items-center justify-between p-6 lg:px-8"
          aria-label="Global"
        >
          <div className="flex lg:flex-1">
            <a href="../" className="-m-1.5 p-1.5 underline-grade">
              <img className="h-12 w-auto" src="img/3DWebWhite.webp" alt="" />
            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(true)}
            ></button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <a
              href="../
    "
              className="text-sm font-semibold leading-6 text-white underline-grade"
            >
              Назад &rarr;
            </a>
          </div>
        </nav>
      </header>
      <div className=" grid grid-cols-1 grid-flow-row gap-4 lg:grid-cols-2 p-3">
        <motion.div
          viewport={{ amount: 0.1, once: true }}
          initial="hidden"
          whileInView="visible"
          className="card-lg-h rounded-lg"
        >
          <a href="https://lomonosovites.ru/">
            <motion.img
              custom={2}
              variants={CardLAnimation}
              src="/img/lomonosovites.webp"
              alt=""
            />
          </a>
        </motion.div>
        <motion.div
          viewport={{ amount: 0.1, once: true }}
          initial="hidden"
          whileInView="visible"
          className="card-lg-h rounded-lg"
        >
          <a href="https://luvidenta.ru/">
            <motion.img
              custom={2}
              variants={CardRAnimation}
              src="/img/luvidenta.webp"
              alt=""
            />
          </a>
        </motion.div>
        <motion.div
          viewport={{ amount: 0.1, once: true }}
          initial="hidden"
          whileInView="visible"
          className="card-lg-h rounded-lg"
        >
          <a href="https://vyacheslav-mashtakov.ru/">
            <motion.img
              custom={1}
              variants={CardLAnimation}
              src="/img/rep.webp"
              alt=""
            />
          </a>
        </motion.div>{" "}
        <motion.div
          viewport={{ amount: 0.1, once: true }}
          initial="hidden"
          whileInView="visible"
          className="card-lg-h rounded-lg"
        >
          <a href="/MBFBarber/">
            <motion.img
              custom={3}
              variants={CardRAnimation}
              src="/img/mbf-barber.webp"
              alt=""
            />
          </a>
        </motion.div>{" "}
        <motion.div
          viewport={{ amount: 0.1, once: true }}
          initial="hidden"
          whileInView="visible"
          className="card-lg-h rounded-lg"
        >
          <a href="http://y911498s.beget.tech/valorant">
            <motion.img
              custom={3}
              variants={CardLAnimation}
              src="/img/val.webp"
              alt=""
            />
          </a>
        </motion.div>{" "}
        <motion.div
          viewport={{ amount: 0.1, once: true }}
          initial="hidden"
          whileInView="visible"
          className="card-lg-h rounded-lg"
        >
          <a href="http://y911498s.beget.tech/fortnite">
            <motion.img
              custom={4}
              variants={CardRAnimation}
              src="/img/fort.webp"
              alt=""
            />
          </a>
        </motion.div>
        <motion.div
          viewport={{ amount: 0.1, once: true }}
          initial="hidden"
          whileInView="visible"
          className="card-lg-h rounded-lg"
        >
          <a href="http://y911498s.beget.tech/csgo">
            <motion.img
              custom={5}
              variants={CardLAnimation}
              src="/img/cs.webp"
              alt=""
            />
          </a>
        </motion.div>
      </div>
    </div>
  );
}

export default Card;
