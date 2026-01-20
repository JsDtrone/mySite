import {
  SparklesIcon,
  WrenchScrewdriverIcon,
  ClockIcon,
  WalletIcon,
  PhotoIcon,
  FilmIcon,
  CubeIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

const features = [
  {
    name: "Единый цифровой стиль",
    description:
      "Создаём целостный образ бренда: от дизайна сайта до адаптации контента. Обработаем ваши фото, смонтируем видео из готовых материалов, чтобы всё говорило на одном визуальном языке.",
    icon: SparklesIcon,
  },
  {
    name: "Сайт, готовый к запуску",
    description:
      "Мы не сдаём «пустую» верстку. Наполняем сайт обработанными фото, смонтированными роликами и графикой. Ваш проект начинает работать сразу после сдачи.",
    icon: CheckCircleIcon,
  },
  {
    name: "Экономия времени и бюджета",
    description:
      "Один специалист на всё: вёрстка, дизайн, обработка медиа. Вам не нужно искать верстальщика, дизайнера и монтажёра по отдельности. Прозрачная смета без скрытых платежей.",
    icon: WalletIcon,
  },

  {
    name: "Глубина экспертизы",
    description:
      "Понимаем сайты как систему. Знаем, как цветокоррекция фото влияет на восприятие, а динамичный монтаж — на вовлечённость. Создаём не просто страницы, а цифровые впечатления.",
    icon: CubeIcon,
  },
  {
    name: "Работа с вашими материалами",
    description:
      "Используем то, что у вас уже есть: сырые фото, видеофрагменты, логотипы. Обработаем, смонтируем, адаптируем и органично встроим в новый сайт, экономя ваши ресурсы.",
    icon: FilmIcon,
  },
  {
    name: "Чёткий процесс и сроки",
    description:
      "Прозрачные этапы от брифа до сдачи. Вы всегда знаете, на какой стадии проект и когда получите результат. Соблюдаем дедлайны и поддерживаем ясную коммуникацию.",
    icon: ClockIcon,
  },
];
export default function Benefits() {
  const TitleAnimation = {
    hidden: {
      x: 0,
      y: 100,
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
  const Benefit1Animation = {
    hidden: {
      x: 0,
      y: -100,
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
  // const Benefit2Animation = {
  //   hidden: {
  //     x: 100,
  //     y: -100,
  //     opacity: 0,
  //   },
  //   visible: (custom) => ({
  //     x: 0,
  //     y: 0,
  //     opacity: 1,
  //     transition: {
  //       type: "easyOut",
  //       delay: custom * 0.2,
  //       duration: 0.6,
  //     },
  //   }),
  // };
  // const Benefit3Animation = {
  //   hidden: {
  //     x: -100,
  //     y: 100,
  //     opacity: 0,
  //   },
  //   visible: (custom) => ({
  //     x: 0,
  //     y: 0,
  //     opacity: 1,
  //     transition: {
  //       type: "easyOut",
  //       delay: custom * 0.2,
  //       duration: 0.6,
  //     },
  //   }),
  // };
  // const Benefit4Animation = {
  //   hidden: {
  //     x: 100,
  //     y: 100,
  //     opacity: 0,
  //   },
  //   visible: (custom) => ({
  //     x: 0,
  //     y: 0,
  //     opacity: 1,
  //     transition: {
  //       type: "easyOut",
  //       delay: custom * 0.2,
  //       duration: 0.6,
  //     },
  //   }),
  // };
  return (
    <motion.div
      viewport={{ amount: 0.2, once: true }}
      initial="hidden"
      whileInView="visible"
      className="bg-white-me  py-24 sm:py-32"
      id="benefits"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <motion.p
            variants={TitleAnimation}
            custom={4}
            className="mt-2 text-3xl font-bold tracking-tight  sm:text-4xl text-balance  text-transparents purpleToBlue  "
          >
            Почему стоит выбрать именно нас?
          </motion.p>
        </div>
        <motion.div
          viewport={{ amount: 0.1, once: true }}
          initial="hidden"
          whileInView="visible"
          className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl"
        >
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16 md:mx-0 mx-auto">
            {features.map((feature) => (
              <motion.div
                variants={Benefit1Animation}
                custom={features.indexOf(feature) + 6}
                key={feature.name}
                className="relative md:pl-16 "
              >
                <dt className="text-base  font-semibold leading-7 text-gray-900">
                  <div className="absolute  left-0 top-0  h-10 w-10 items-center hidden justify-center rounded-lg  pinkToOrange md:flex ">
                    <feature.icon
                      className="h-6 w-6 text-white "
                      aria-hidden="true"
                    />
                  </div>
                  <span className="skyblueToPurple text-transparents">
                    {feature.name}
                  </span>
                </dt>
                <dd className="mt-2 text-base leading-7  text-gray-600-me text-balance">
                  {feature.description}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
    </motion.div>
  );
}
