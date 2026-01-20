import React, { forwardRef } from "react";
import { motion } from "framer-motion";
const TitleAnimation = {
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
      duration: 0.6,
    },
  }),
};
const Overlay = forwardRef(({ caption, scroll }, ref) => (
  <div
    ref={ref}
    onScroll={(e) => {
      scroll.current =
        e.target.scrollTop / (e.target.scrollHeight - window.innerHeight);
    }}
    className="scroll "
  >
    {/* <header className="fixed inset-x-0 top-0 z-50">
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
    </header> */}
    <div className="heg2">
      <motion.div
        viewport={{ amount: 0.2, once: true }}
        initial="hidden"
        whileInView="visible"
        className="dot"
      >
        <motion.div
          variants={TitleAnimation}
          custom={2}
          className="text-slate-100"
        >
          <p className="title-port mb-3">Брифинг</p>
          <p>
            Мы знакомимся, собираем информацию о вашем бизнесе, узнаем цели и
            задачи проекта, предлагаем решения.
          </p>
        </motion.div>
      </motion.div>
    </div>

    <div className="heg1">
      <motion.div
        viewport={{ amount: 0.2, once: true }}
        initial="hidden"
        whileInView="visible"
        className="dot"
      >
        <motion.div
          variants={TitleAnimation}
          custom={2}
          className="text-slate-100"
        >
          <p className="title-port mb-3">Аналитика</p>
          <p>
            Изучаем вашу целевую аудиторию, конкурентов, погружаемся в проект.
          </p>
        </motion.div>
      </motion.div>
    </div>
    <div className="heg1">
      <motion.div
        viewport={{ amount: 0.2, once: true }}
        initial="hidden"
        whileInView="visible"
        className="dot"
      >
        <motion.div
          variants={TitleAnimation}
          custom={2}
          className="text-slate-100"
        >
          <p className="title-port mb-3">Планирование ТЗ</p>
          <p>
            Разрабатываем техническое задание, определяем план работ, составляем
            смету.
          </p>
        </motion.div>
      </motion.div>
    </div>
    <div className="heg1">
      <motion.div
        viewport={{ amount: 0.2, once: true }}
        initial="hidden"
        whileInView="visible"
        className="dot"
      >
        <motion.div
          variants={TitleAnimation}
          custom={2}
          className="text-slate-100"
        >
          <p className="title-port mb-3">Дизайн</p>
          <p>
            Создаем и согласовываем прототипы интерфейсов, отрисовываем макеты.
          </p>
        </motion.div>
      </motion.div>
    </div>
    <div className="heg1">
      <motion.div
        viewport={{ amount: 0.2, once: true }}
        initial="hidden"
        whileInView="visible"
        className="dot"
      >
        <motion.div
          variants={TitleAnimation}
          custom={2}
          className="text-slate-100"
        >
          <p className="title-port mb-3">Разработка</p>
          <p>Программируем сайт с учетом требований технического задания.</p>
        </motion.div>
      </motion.div>
    </div>
    <div className="heg1">
      <motion.div
        viewport={{ amount: 0.2, once: true }}
        initial="hidden"
        whileInView="visible"
        className="dot"
      >
        <motion.div
          variants={TitleAnimation}
          custom={2}
          className="text-slate-100"
        >
          <p className="title-port mb-3">Запуск</p>Тестируем и запускаем продукт
          на продакшн.
        </motion.div>
      </motion.div>
    </div>
    <div className="heg1">
      <motion.div
        viewport={{ amount: 0.2, once: true }}
        initial="hidden"
        whileInView="visible"
        className="dot"
      >
        <motion.div
          variants={TitleAnimation}
          custom={2}
          className="text-slate-100"
        >
          <p className="title-port mb-3">Поддержка</p>
          <p>Сопровождаем сайт и дорабатываем по необходимости.</p>
        </motion.div>
      </motion.div>
    </div>
  </div>
));

export default Overlay;
