import { motion } from "framer-motion";

export default function Process() {
  const TextAnimation = {
    hidden: {
      x: -400,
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
  return (
    <div
      className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32 bg-second"
      id="process"
    >
      <motion.div
        viewport={{ amount: 0.3, once: true }}
        initial="hidden"
        whileInView="visible"
        className="mx-auto max-w-7xl px-6 lg:px-8"
      >
        <div className="mx-auto max-w-2xl lg:mx-0">
          <motion.h2
            variants={TextAnimation}
            custom={2}
            className="text-4xl font-bold tracking-tight  text-start text-white sm:text-6xl"
          >
            Процесс работы
          </motion.h2>
          <motion.p
            variants={TextAnimation}
            custom={3}
            className="mt-10 text-lg leading-8 text-start  text-white  text-balance "
          >
            Вам интересно узнать, как мы воплощаем ваши идеи в жизнь и создаем
            потрясающие сайты? Вникните в детали процесса создания веб-сайта и
            узнайте все этапы воплощения в жизнь ваших идей.
          </motion.p>
        </div>
        <motion.div
          variants={TextAnimation}
          custom={4}
          className="mx-auto mt-12  max-w-2xl lg:mx-0  lg:max-w-none"
        >
          <div className="grid grid-cols-1   gap-x-8 gap-y-6  leading-7 font-bold text-start  text-white sm:grid-cols-2 md:flex lg:gap-x-10">
            <a href="/process" className="text-white underline-grade">
              Узнать подробнее <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
