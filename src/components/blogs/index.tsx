import { motion } from "framer-motion";
import type { IFeature } from "../../types";

const blogs: IFeature[] = [
  {
    image: "./images/feature.jpg",
    title: "یک متن آزمایشی خبر در اینجا قرار گرفته است.",
  },
  {
    image: "./images/feature.jpg",
    title: "یک متن آزمایشی خبر در اینجا قرار گرفته است.",
  },
  {
    image: "./images/feature.jpg",
    title: "یک متن آزمایشی خبر در اینجا قرار گرفته است.",
  },
];

const Blogs = () => {
  return (
    <section className="container mx-auto flex flex-col gap-8 p-2.5 mb-[154px]">
      <motion.h2
        className="text-[48px] font-bold text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] bg-clip-text text-transparent text-[48px] font-bold">
          وبلاگ ها
        </span>
      </motion.h2>
      <div className="relative grid md:grid-cols-3 gap-[30px]">
        {blogs.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="w-full flex flex-col gap-2.5 p-4 border-2 border-gray-900 rounded-lg relative -z-50"
          >
            <img src={item.image} height={300} />
            <p className="text-[18px] font-bold text-right pb-[71px]">
              {item.title}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="flex justify-center">
        <button
          type="button"
          className="px-5 py-2 rounded-md border text-nowrap border-[#212529] bg-[#BF5AF2] cursor-pointer"
        >
          مشاهده تمامی وبلاگ ها
        </button>
      </div>
    </section>
  );
};

export default Blogs;
