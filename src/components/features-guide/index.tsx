import { motion } from "framer-motion";
import type { IFeature } from "../../types";
import BackgroundFade from "../background-fade";

const features_guide: IFeature[] = [
  {
    image: "./images/feature.jpg",
    title: " چگونه با کمک ساخت تصاویر مشابه ، تصاویر با کیفیتی تولید کنیم ؟",
    gradient: "bg-linear-to-bl from-black to-[#805A20]"
  },
  {
    image: "./images/feature.jpg",
    title: " چگونه با کمک ساخت تصاویر مشابه ، تصاویر با کیفیتی تولید کنیم ؟",
    gradient: "bg-linear-to-r from-[#803241] via-[#6D4880] to-[#805A20]"
  },
  {
    image: "./images/feature.jpg",
    title: " چگونه با کمک ساخت تصاویر مشابه ، تصاویر با کیفیتی تولید کنیم ؟",
    gradient: "bg-linear-to-br from-black to-[#803241]"
  },
];

const FeaturesGuide = () => {
  return (
    <section className="container mx-auto flex flex-col gap-[30px] mt-10 pb-[190px] relative">
      <BackgroundFade className="h-[550px] top-35" />
      <motion.h2
        className="text-5xl lg:text-7xl font-bold mb-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] bg-clip-text text-transparent text-[48px] font-bold">
          قبل استفاده حتما باید مطالعه کنید
        </span>
      </motion.h2>
      <div className="relative grid md:grid-cols-3 gap-[30px]">
        {features_guide.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className={`p-0.5 rounded-lg overflow-hidden ${item.gradient}`}
          >
            <div className="flex flex-col gap-2.5 p-4 bg-black/75 rounded-lg">
              <img src={item.image} height={300} />
              <p className="text-[18px] font-bold text-right">{item.title}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesGuide;
