import { useState, useEffect } from "react";
import { motion, useAnimate, stagger } from "framer-motion";
import { MenuToggle } from "./MenuToggle";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVk, faTelegram } from "@fortawesome/free-brands-svg-icons";
function useMenuAnimation(isOpen) {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    const menuAnimations = isOpen
      ? [
          [
            "nav",
            { transform: "translateX(0%)" },
            { ease: [0.08, 0.65, 0.53, 0.96], duration: 0.6 },
          ],
          [
            "li",
            { transform: "scale(1)", opacity: 1, filter: "blur(0px)" },
            { delay: stagger(0.05), at: "-0.1" },
          ],
        ]
      : [
          [
            "li",
            { transform: "scale(0.5)", opacity: 0, filter: "blur(10px)" },
            { delay: stagger(0.05, { from: "last" }), at: "<" },
          ],
          ["nav", { transform: "translateX(-100%)" }, { at: "-0.1" }],
        ];

    animate([
      [
        "path.top",
        { d: isOpen ? "M 3 16.5 L 17 2.5" : "M 2 2.5 L 20 2.5" },
        { at: "<" },
      ],
      ["path.middle", { opacity: isOpen ? 0 : 1 }, { at: "<" }],
      [
        "path.bottom",
        { d: isOpen ? "M 3 2.5 L 17 16.346" : "M 2 16.346 L 20 16.346" },
        { at: "<" },
      ],
      ...menuAnimations,
    ]);
  }, [isOpen]);

  return scope;
}
const navigation = [
  { name: "Портфолио", href: "/portfolio" },
  { name: "Преимущества", href: "#benefits" },
  { name: "Процесс", href: "#process" },
  { name: "Услуги", href: "#services" },
  { name: "Контакты", href: "#contacts" },
];

export default function MenuF() {
  const [isOpen, setIsOpen] = useState(false);

  const scope = useMenuAnimation(isOpen);
  const textAnimtion = {
    hidden: {
      x: 600,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      opacity: 1,
      transition: { type: "backOut", delay: custom * 0.2 },
    }),
  };
  const TgAnimation = {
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
  return (
    <div className="lg:hidden " ref={scope}>
      <nav className="menu pt-0 z-100 text-4xl font-bold lg:hidden text-zinc-950 ">
        <div className="p-6 mb-10">
          <a href="#" className="">
            <img className=" h-12 w-auto" src="img/3DWeb.webp" alt="" />
          </a>
        </div>
        <div className="">
          <ul>
            {navigation.map((item) => (
              <motion.a
                variants={textAnimtion}
                custom={navigation.indexOf(item) + 3}
                onClick={() => setIsOpen(false)}
                key={item.name}
                href={item.href}
                className=" font-bold text-4xl text-black underline-grade"
              >
                <li className="pb-6 pl-14 text-start ">{item.name}</li>
              </motion.a>
            ))}
          </ul>
        </div>
        <div className="wd-40  absolute bottom-6 ps-8">
          <ul className="flex flex-wrap items-center justify-start mt-6 md:mt-3 text-sm font-medium text-gray-500 dark:text-gray-400 ">
            <motion.li variants={VkAnimation} custom={2}>
              <a
                href="https://vk.com/id574674904"
                className="mr-4 hover:underline md:mr-6 n"
              >
                <FontAwesomeIcon
                  className=" font-size-icon mx-2 p-2  text-dark   "
                  icon={faVk}
                />
              </a>
            </motion.li>
            <motion.li variants={TgAnimation} custom={2}>
              <a href="https://t.me/Dtron39" className="hover:underline ">
                <FontAwesomeIcon
                  className=" font-size-icon mx-2 p-2  text-dark"
                  icon={faTelegram}
                />
              </a>
            </motion.li>
          </ul>
        </div>
      </nav>
      <MenuToggle toggle={() => setIsOpen(!isOpen)} />
    </div>
  );
}
