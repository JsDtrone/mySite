import { CheckIcon } from "@heroicons/react/20/solid";
import Modal from "./Modal";
import { motion } from "framer-motion";

const includedFeatures1 = [
  "Дизайн",
  "До 5 страниц",
  "От 5 дней",
  "Оптимизация",
];

const includedFeatures2 = ["Дизайн", "1 страница", "От 3 дней", "Оптимизация"];

const includedFeatures3 = [
  "Дизайн",
  "До 5 страниц",
  "От 7 дней",
  "Оптимизация",
];
const includedFeatures4 = [
  "Дизайн",
  "От 5 страниц",
  "От 10 дней",
  "Оптимизация",
];
export default function Services() {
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

  return (
    <motion.div
      viewport={{ amount: 0.1, once: true }}
      initial="hidden"
      whileInView="visible"
      className="bg-white-me pt-24 sm:pt-32 pb-5"
      id="services"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl sm:text-center">
          <motion.h2
            variants={TextAnimation}
            custom={2}
            className="text-3xl font-bold tracking-tight text-gray-600-me sm:text-4xl  text-transparents purpleToBlue"
          >
            Услуги
          </motion.h2>
          <motion.p
            variants={TextAnimation}
            custom={4}
            className="mt-6 text-lg leading-8 text-gray-600-me text-balance"
          >
            От создания лендингов до корпоративных сайтов - у нас имеются навыки
            и опыт, чтобы помочь вашему бизнесу достичь необходимых результатов.
          </motion.p>
        </div>
        <motion.div
          viewport={{ amount: 0.2, once: true }}
          initial="hidden"
          whileInView="visible"
          className=""
        >
          <motion.div
            variants={CardLAnimation}
            custom={1}
            className="mx-auto mt-16 max-w-2xl rounded-3xl ring-1 ring-gray-200-me sm:mt-20 lg:mx-0 lg:flex lg:max-w-none"
          >
            <div className="p-8 sm:p-10 lg:flex-auto">
              <h3 className="text-2xl font-bold tracking-tight text-gray-900-me text-start  text-transparents  redToOPurple">
                Сайт визитка / Лендинг
              </h3>
              <p className="mt-6 text-base leading-7 text-balance text-gray-600-me text-start">
                Это сайт, который состоит из одной или нескольких страниц и
                специализирован на презентации конкретного товара или услуги.
                Сайт сфокусирован на одной задаче — склонить пользователя к
                выполнению целевого действия.
              </p>
              <div className="mt-10 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-transparents pinkToPurple">
                  Что включено?
                </h4>
                <div className="h-px flex-auto bg-gray-100" />
              </div>
              <ul
                role="list"
                className="mt-8 grid grid-cols-1 gap-4 text-sm leading-6  text-gray-600-me sm:grid-cols-2 sm:gap-6"
              >
                {includedFeatures1.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckIcon
                      className="h-6 w-5 flex-none text-indigo-600"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
              <div className="rounded-2xl bg-gray-50-me py-10 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center lg:py-20">
                <div className="mx-auto max-w-xs px-8">
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900-me">
                      35 тыс
                    </span>
                    <span className="text-sm font-semibold leading-6 tracking-wide  text-gray-600-me">
                      РУБ
                    </span>
                  </p>

                  <Modal stClass="mt-10 block w-full rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" />

                  <p className="mt-6 text-xs leading-5  text-gray-600-me">
                    Цена за создание сайта. Хостинг и домен оплачивается
                    отдельно
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          viewport={{ amount: 0.2, once: true }}
          initial="hidden"
          whileInView="visible"
          className=""
        >
          <motion.div
            variants={CardRAnimation}
            custom={1}
            className="mx-auto mt-4 max-w-2xl rounded-3xl ring-1 ring-gray-200-me sm:mt-6 lg:mx-0 lg:flex  lg:flex-row-reverse lg:max-w-none"
          >
            <div className="p-8 sm:p-10 lg:flex-auto">
              <h3 className="text-2xl font-bold tracking-tight text-gray-900-me text-start  text-transparents purpleToBlue">
                Промо-сайт
              </h3>
              <p className="mt-6 text-base leading-7 text-balance  text-gray-600-me text-start ">
                Такие сайты используются для продвижения акционных товаров или
                новых предложений, могут создаваться дополнительно к основному
                сайту.
              </p>
              <div className="mt-10 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-transparents pinkToPurple">
                  Что включено?
                </h4>
                <div className="h-px flex-auto bg-gray-100" />
              </div>
              <ul
                role="list"
                className="mt-8 grid grid-cols-1 gap-4 text-sm leading-6  text-gray-600-me sm:grid-cols-2 sm:gap-6"
              >
                {includedFeatures2.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckIcon
                      className="h-6 w-5 flex-none text-indigo-600"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
              <div className="rounded-2xl bg-gray-50-me py-10 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center lg:py-20">
                <div className="mx-auto max-w-xs px-8">
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900-me">
                      40 тыс
                    </span>
                    <span className="text-sm font-semibold leading-6 tracking-wide  text-gray-600-me">
                      РУБ
                    </span>
                  </p>
                  <Modal stClass="mt-10 block w-full rounded-md  px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" />

                  <p className="mt-6 text-xs leading-5  text-gray-600-me">
                    Цена за создание сайта. Хостинг и домен оплачивается
                    отдельно
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          viewport={{ amount: 0.2, once: true }}
          initial="hidden"
          whileInView="visible"
          className=""
        >
          <motion.div
            variants={CardLAnimation}
            custom={1}
            className="mx-auto mt-4 max-w-2xl rounded-3xl ring-1 ring-gray-200-me sm:mt-6 lg:mx-0 lg:flex lg:max-w-none"
          >
            <div className="p-8 sm:p-10 lg:flex-auto">
              <h3 className="text-2xl font-bold tracking-tight text-gray-900-me text-start  text-transparents redToOPurple ">
                Сайт-портфолио
              </h3>
              <p className="mt-6 text-base leading-7 text-balance  text-gray-600-me text-start">
                Сайт-портфолио — это прекрасная возможность для демонстрации
                своих навыков, опыта и выполненных кейсов. Он позволяет в лучшем
                свете презентовать свой профессионализм и привлечь потенциальных
                работодателей или клиентов.
              </p>
              <div className="mt-10 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-transparents pinkToPurple">
                  Что включено?
                </h4>
                <div className="h-px flex-auto bg-gray-100" />
              </div>
              <ul
                role="list"
                className="mt-8 grid grid-cols-1 gap-4 text-sm leading-6  text-gray-600-me sm:grid-cols-2 sm:gap-6"
              >
                {includedFeatures3.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckIcon
                      className="h-6 w-5 flex-none text-indigo-600"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
              <div className="rounded-2xl bg-gray-50-me py-10 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center lg:py-20">
                <div className="mx-auto max-w-xs px-8">
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900-me">
                      45 тыс
                    </span>
                    <span className="text-sm font-semibold leading-6 tracking-wide  text-gray-600-me">
                      РУБ
                    </span>
                  </p>
                  <Modal stClass="mt-10 block w-full rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" />

                  <p className="mt-6 text-xs leading-5  text-gray-600-me">
                    Цена за создание сайта. Хостинг и домен оплачивается
                    отдельно
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          viewport={{ amount: 0.2, once: true }}
          initial="hidden"
          whileInView="visible"
          className=""
        >
          <motion.div
            variants={CardRAnimation}
            custom={1}
            className="mx-auto mt-4 max-w-2xl rounded-3xl ring-1 ring-gray-200-me sm:mt-6 lg:mx-0 lg:flex lg:max-w-none lg:flex-row-reverse mb-16"
          >
            <div className="p-8 sm:p-10 lg:flex-auto">
              <h3 className="text-2xl font-bold tracking-tight text-gray-900-me text-start  text-transparents purpleToBlue">
                Имиджeвый сайт
              </h3>
              <p className="mt-6 text-base leading-7 text-balance  text-gray-600-me text-start">
                Имиджевый сайт выстраивает четкую ассоциацию с брендом,
                подчеркивает статус и демонстрирует посетителям, что ваша
                компания — единственная в своем роде, а не одна из многих.
              </p>
              <div className="mt-10 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-transparents pinkToPurple">
                  Что включено?
                </h4>
                <div className="h-px flex-auto bg-gray-100" />
              </div>
              <ul
                role="list"
                className="mt-8 grid grid-cols-1 gap-4 text-sm leading-6  text-gray-600-me sm:grid-cols-2 sm:gap-6"
              >
                {includedFeatures4.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckIcon
                      className="h-6 w-5 flex-none text-indigo-600"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
              <div className="rounded-2xl bg-gray-50-me py-10 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center lg:py-20">
                <div className="mx-auto max-w-xs px-8">
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900-me">
                      70 тыс
                    </span>
                    <span className="text-sm font-semibold leading-6 tracking-wide  text-gray-600-me">
                      РУБ
                    </span>
                  </p>
                  <Modal stClass="mt-10 block w-full rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" />

                  <p className="mt-6 text-xs leading-5  text-gray-600-me">
                    Цена за создание сайта. Хостинг и домен оплачивается
                    отдельно
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
