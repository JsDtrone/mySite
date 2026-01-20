import { useState } from "react";

import { Dialog } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

import { motion } from "framer-motion";

import MenuF from "./MenuAmim/MenuF";

const navigation = [
  { name: "Портфолио", href: "/portfolio" },
  { name: "Преимущества", href: "#benefits" },
  { name: "Процесс", href: "#process" },
  { name: "Услуги", href: "#services" },
  { name: "Контакты", href: "#contacts" },
];

export default function Example() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
      transition: { type: "easyOut", delay: custom * 0.2, duration: 0.6 },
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
        type: "easyOut",
        delay: custom * 0.2,
        duration: 0.6,
      },
    }),
  };
  const SlogonAnimation = {
    hidden: {
      x: -500,
      y: 0,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: { type: "easyOut", delay: custom * 0.2, duration: 1 },
    }),
  };
  const SlogonSubDAnimation = {
    hidden: {
      x: 0,
      y: 200,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: "easyOut",
        delay: custom * 0.2,
        duration: 0.9,
      },
    }),
  };
  const SlogonLinkRAnimation = {
    hidden: {
      x: 150,
      y: 0,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: "easyOut",
        delay: custom * 0.2,
        duration: 0.6,
      },
    }),
  };
  const SlogonLinkLAnimation = {
    hidden: {
      x: -150,
      y: 0,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: "easyOut",
        delay: custom * 0.2,
        duration: 0.6,
      },
    }),
  };
  return (
    <motion.div
      viewport={{ amount: 0.2, once: true }}
      initial="hidden"
      whileInView="visible"
      className="bg-first "
    >
      <header className="wd-100p absolute inset-x-0 top-0 z-40 bg-transparent lg:bg-zinc-900">
        <nav
          className="flex items-center justify-between p-2 lg:px-8 "
          aria-label="Global"
        >
          <div className="flex lg:flex-1">
            <motion.a
              variants={LogoAnimation}
              custom={2}
              href="#"
              className="-m-1.5 p-1.5 hidden lg:block"
            >
              <img className="h-12 w-auto" src="img/3DWebWhite.webp" alt="" />
            </motion.a>
          </div>

          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <motion.a
                variants={textAnimation}
                custom={navigation.indexOf(item) + 2}
                key={item.name}
                href={item.href}
                className="text-sm font-semibold leading text-indigo-300 underline-grade"
              >
                {item.name}
              </motion.a>
            ))}
          </div>
        </nav>
      </header>
      <MenuF />
      <div className="relative isolate  px-4 sm:px-6  lg:px-12">
        <div className=" w-full h-screen flex items-end   pb-11 ">
          <div className="text-start  w-full ">
            <motion.h1
              variants={SlogonAnimation}
              custom={3}
              className="font-Unbounded text-3xl sm:text-4xl md:text-5xl lg:text-6xl  font-bold tracking-tight text-white sm:leading-tight  sm:pe-10"
            >
              Digital-партнёр для вашего бизнеса: создаём сайты, контент и
              результат
            </motion.h1>

            <motion.p
              variants={SlogonSubDAnimation}
              custom={3}
              className="mt-6 text-lg sm:text-xl  text-white text-balance "
            >
              Мы не просто исполнители. Мы ваша команда на аутсорсе для полного
              цикла: от разработки уникального сайта до производства
              профессионального фото, видео, презентаций и дизайна.
              <span className="hidden sm:inline">
                {" "}
                Получите целостный цифровой образ, который выделит вас среди
                конкурентов и привлечёт клиентов.
              </span>
            </motion.p>
          </div>
        </div>
        <div
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
