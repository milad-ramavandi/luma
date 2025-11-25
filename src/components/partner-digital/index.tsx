import { motion } from "framer-motion";
import type { IFeature } from "../../types";

const partners: IFeature[] = [
  {
    image: "./images/Assistant Card.png",
  },
  {
    image: "./images/Assistant Card-1.png",
  },
  {
    image: "./images/Assistant Card-2.png",
  },
];

const PartnerDigital = () => {
  return (
    <div className="container mx-auto flex flex-col gap-[122px] mt-[170px] mb-[46px]">
      <motion.h2
        className="text-[48px] font-bold text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y:0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] bg-clip-text text-transparent text-[48px] font-bold">
          همکار دیجیتال خود را خلق کنید
        </span>
      </motion.h2>
      <div className="relative grid md:grid-cols-3 gap-[30px]">
        {partners.map((item, index) => {
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <img src={item.image} className={`${index === 1 && "md:scale-115"} w-full h-full lg:w-[369px] lg:h-[300]`}/>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default PartnerDigital;
