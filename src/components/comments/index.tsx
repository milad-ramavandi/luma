import { motion } from "framer-motion";
import type { IComment } from "../../types";
import CommentCard from "./comment-card";
import BackgroundFade from "../background-fade";

const comments: IComment[] = [
  {
    user: { image: "./images/user.png", name: "رضا قاسمی" },
    rating: 4.7,
    description:
      "قبل از لوما، اشتراک سه سرویس هوش مصنوعی مختلف را داشتم. الان تمام کارهایم را با نصف هزینه و در یک پلتفرم یکپارچه انجام می‌دهم. دسترسی به همه مدل‌ها، همه‌چیز را ساده کرده.",
    tags: ["چت هوشمند", "تجربه کاربری"],
  },
  {
    user: { image: "./images/user.png", name: "رضا قاسمی" },
    rating: 4.7,
    description:
      "قبل از لوما، اشتراک سه سرویس هوش مصنوعی مختلف را داشتم. الان تمام کارهایم را با نصف هزینه و در یک پلتفرم یکپارچه انجام می‌دهم. دسترسی به همه مدل‌ها، همه‌چیز را ساده کرده.",
    tags: ["چت هوشمند", "تجربه کاربری"],
  },
  {
    user: { image: "./images/user.png", name: "رضا قاسمی" },
    rating: 4.7,
    description:
      "قبل از لوما، اشتراک سه سرویس هوش مصنوعی مختلف را داشتم. الان تمام کارهایم را با نصف هزینه و در یک پلتفرم یکپارچه انجام می‌دهم. دسترسی به همه مدل‌ها، همه‌چیز را ساده کرده.",
    tags: ["چت هوشمند", "تجربه کاربری"],
  },
  {
    user: { image: "./images/user.png", name: "رضا قاسمی" },
    rating: 4.7,
    description:
      "قبل از لوما، اشتراک سه سرویس هوش مصنوعی مختلف را داشتم. الان تمام کارهایم را با نصف هزینه و در یک پلتفرم یکپارچه انجام می‌دهم. دسترسی به همه مدل‌ها، همه‌چیز را ساده کرده.",
    tags: ["چت هوشمند", "تجربه کاربری"],
  },
];

const Comments = () => {
  return (
    <section className="mt-[106px] pb-[60px]">
      <motion.h2
        className="container mx-auto text-[48px] font-bold text-center mb-[68px]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <span className="bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] bg-clip-text text-transparent text-[48px] font-bold">
          نظرات کاربران
        </span>
      </motion.h2>
      <div className="w-screen 2xl:w-auto h-[700px] flex flex-col gap-12 relative">
        <div className="absolute w-1/4 h-full right-0 top-0 bg-linear-to-r from-transparent to-black z-50"></div>
        <div className="absolute w-1/4 h-full left-0 top-0 bg-linear-to-r from-black to-transparent z-50"></div>
        <BackgroundFade className="h-[400px] -bottom-15"/>
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex translate-x-1/4"
        >
          {comments.map((item, index) => (
            <div
              key={index}
              className="min-w-[538px] p-px bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] overflow-hidden"
            >
              <CommentCard {...item} />
            </div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -300 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex"
        >
          {comments.map((item, index) => (
            <div
              key={index}
              className="min-w-[538px] p-px bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] overflow-hidden"
            >
              <CommentCard {...item} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Comments;
