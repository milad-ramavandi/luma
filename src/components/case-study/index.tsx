import { motion } from "framer-motion";

const CaseStudy = () => {
  return (
    <motion.section
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="container mx-auto flex flex-col gap-10 relative"
    >
      <motion.h2
        className="text-[40px] font-medium text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] bg-clip-text text-transparent text-[48px] font-bold">
          با دستیار هوش مصنوعی سفارشی لوما، پشتیبانی و راهنمایی اختصاصی لحظه‌ای
          برای شما!
        </span>
      </motion.h2>
      <div className="max-w-5xl mx-auto max-h-[700] rounded-md px-5">
        <video
          className="w-full h-full"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          <source src="./video/1.mp4" />
        </video>
      </div>
      <div className="w-full flex justify-center items-center gap-8">
        <button
          className="px-5 py-2 rounded-md border text-nowrap border-[#212529] bg-[#BF5AF2] cursor-pointer"
          type="button"
        >
          درخواست دموی رایگان
        </button>
        <button
          className="px-5 py-2 rounded-md border text-nowrap border-[#212529] bg-[#BF5AF2] cursor-pointer"
          type="button"
        >
          راهکار ها
        </button>
      </div>
    </motion.section>
  );
};

export default CaseStudy;
