import Modal from "./Modal";
import { motion } from "framer-motion";

export default function VolumSite() {
  const ModuleAnimation = {
    hidden: {
      x: -400,
      y: 0,
      opacity: 0,
    },
    visible: (custom) => ({
      x: 0,
      y: 0,
      opacity: 1,
      transition: { type: "easyOut", delay: custom * 0.2, duration: 0.7 },
    }),
  };
  return (
    <motion.div
      viewport={{ amount: 0.3, once: true }}
      initial="hidden"
      whileInView="visible"
      className="bg-third py-20"
    >
      <motion.div
        variants={ModuleAnimation}
        custom={2}
        className="mx-auto max-w-7xl py-10 sm:px-6 sm:py-10 lg:px-8"
      >
        <div className="relative isolate overflow-hidden bg-gray-900 px-6 pt-16 shadow-2xl sm:rounded-3xl sm:px-16 md:pt-24 lg:flex lg:gap-x-20 lg:px-24 lg:pt-0">
          <div className="mx-auto max-w-md text-center lg:mx-0 lg:flex-auto lg:py-16 lg:text-left">
            <h2
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-transparents pinkToOrange-me {
  background-im"
            >
              Сайты с 3D моделями: открой захватывающие цифровые впечатления
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Уникальные сайты с 3D моделями, способные на взаимодействие. Если
              вы продаёте неповторимый продукт и хотите презентовать его во всей
              красе, то сайты с 3D моделями ваш вариант.
            </p>
            <div className="mt-10 text-4xl font-bold tracking-tight ">
              от 100 тыс
              <span className="ms-2 text-sm font-semibold leading-6 tracking-wide ">
                РУБ
              </span>
            </div>
            <div className="mt-10 flex items-center justify-center gap-x-6 lg:justify-start">
              <Modal stClass="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white glow-on-hover-3d" />
            </div>
          </div>
          <div className="relative mt-16 h-80 lg:mt-8">
            <img
              className="b-r-10 absolute left-0 top-0 w-[57rem] max-w-none rounded-md bg-white/5 ring-1 ring-white/10"
              src="/img/3dSite.jpg"
              alt="App screenshot"
              width={1824}
              height={1080}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
