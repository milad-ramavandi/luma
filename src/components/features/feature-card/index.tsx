import { motion } from "framer-motion";
import type { IFeatureCardProps } from "../../../types";

const FeatureCard = ({
  image,
  title,
  description,
  gradient,
}: IFeatureCardProps) => {
  return (
    <div className={`w-full h-full bg-[#080808] relative p-8 flex flex-col justify-center rounded-xl overflow-hidden z-50`}>
      <div className="absolute top-0 flex justify-center items-center pointer-events-none -z-50">
        <div className={`w-96 h-44 ${gradient} blur-3xl opacity-50 rounded-full`}></div>
      </div>
      <img
        src={image}
        className="text-6xl mb-6"
      />

      <h3 className="text-2xl text-center mb-3">{title}</h3>
      <p className="text-[#6C757D] mb-6 text-center leading-relaxed text-[21px] font-bold">
        {description}
      </p>

      <motion.button
        whileHover={{ x: -5 }}
        className="w-[148px] mx-auto text-nowrap text-[#F8F9FA] text-[18px] font-bold border border-[#212529] rounded-md py-2 px-5"
      >
        اطلاعات بیشتر
      </motion.button>
    </div>
  );
};

export default FeatureCard;
