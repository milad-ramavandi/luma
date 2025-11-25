import { motion } from "framer-motion";
import type { IFeature } from "../../types";
import FeatureCard from "./feature-card";

const features: IFeature[] = [
  {
    image: "./images/helmet.png",
    title: "پشتیبانی ۲۴/۷",
    description: "همیشه آماده پاسخ به مشتریان بر اساس دانش اختصاصی.",
    gradient: "bg-amber-800",
  },

  {
    image: "./images/neon-rings.png",
    title: "ادغام آسان",
    description: "دستیار را با ا اپلیکیشن‌تان یکپارچه کنید، بدون پیچیدگی.",
    gradient: "bg-red-900",
  },
  {
    image: "./images/atom.png",
    title: "سفارشی‌سازی کامل",
    description: "اطلاعات برندتان را وارد کنید و دستیاری منحصربه‌فرد بسازید.",
    gradient: "bg-purple-900",
  },
];

const Features = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="container mx-auto p-5 mt-[134px] border border-gray-800 rounded-2xl"
    >
      <div className="grid md:grid-cols-3 gap-5">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="p-0.5 bg-linear-to-b from-[#343A40] to-[#080808] rounded-xl overflow-hidden"
          >
            <FeatureCard {...feature} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Features;
