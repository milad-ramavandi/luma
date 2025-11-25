import { motion } from "framer-motion";
import { ChevronDown, Moon, Sun } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isDark, setIsDark] = useState<boolean>(true);
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-6"
    >
      <div className="flex items-center justify-between">
        <motion.img
          src="./images/logo.png"
          alt="logo"
          whileHover={{ scale: 1.05 }}
        />

        <nav className="hidden lg:flex items-center gap-8">
          {["راهکارها", "سرویس‌ها", "منابع", "تعرفه", "وبلاگ"].map(
            (item, i) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ y: -2 }}
                className="text-[#F8F9FA] font-bold text-[18px] transition-colors relative"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {(item === "منابع" || item === "سرویس‌ها") && (
                  <ChevronDown className="inline w-4 h-4 mr-1" />
                )}
                {item}
              </motion.a>
            )
          )}
        </nav>

        <div className="flex items-center gap-4">
          <motion.button
            onClick={() => setIsDark(!isDark)}
            className={`relative w-20 h-10 p-1 rounded-full transition-colors bg-[#3C0061] flex items-center justify-between`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className={`absolute top-1 w-8 h-8 rounded-full shadow-md flex items-center justify-center bg-white`}
              animate={{
                x: isDark ? 0 : -38,
              }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            ></motion.div>
            <Sun className="w-6 h-6" />
            <Moon className="w-6 h-6" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 bg-[#3C0061] border border-[#212529] rounded-md font-bold text-[18px]"
          >
            ورود به حساب
          </motion.button>
        </div>
      </div>

      <div className="px-6 mt-[116.67px]">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <motion.h1
              className="text-5xl lg:text-7xl font-bold mb-6 text-right"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] bg-clip-text text-transparent text-[48px] font-bold">
                هوش مصنوعی، سفارشی برای شما!
              </span>
            </motion.h1>

            <motion.p
              className="text-[21px] font-bold text-gray-300 leading-relaxed mb-8 text-right"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              با این سرویس، شما می‌توانید یک دستیار هوش مصنوعی اختصاصی بسازید که
              با استفاده از اطلاعات برند، محتوای سایت، یا داده‌های شخصی‌سازی‌شده
              شما شکل می‌گیرد، پاسخ‌های دقیق و هوشمند به سؤالات مشتریان ارائه
              دهد. پشتیبانی مداوم به‌صورت ۲۴ ساعته فراهم کند، و به راحتی با
              پلتفرم‌ها و وب‌سایت‌های مختلف ادغام شود تا تجربه کاربری
              منحصربه‌فردی برای شما و مخاطبانتان ایجاد کند.
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2 bg-[#BF5AF2] rounded-lg font-semibold text-lg border border-[#212529]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              شروع به چت
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2 relative"
          >
            <img src="./images/Frame 48.png" />
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
