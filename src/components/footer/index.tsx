import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ y: 300, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-screen 2xl:w-auto pt-px bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] overflow-hidden relative"
    >
      <div className="w-1/2 h-1/2 absolute to-0% left-1/2 -translate-x-1/2 bg-linear-to-r from-[#DA8FFF] via-[#FF6482] to-[#FFB340] blur-3xl opacity-13"></div>
      <div className="bg-[#080808] w-full">
        <div className="container mx-auto pt-[50px] flex flex-col gap-10">
          <div className="flex flex-wrap justify-between xl:flex-nowrap gap-16">
            <div className="flex flex-col gap-6">
              <h3 className="text-[40px] font-medium text-nowrap">لینک‌های مهم</h3>
              <nav className="flex flex-col gap-2">
                {[
                  "راهکار ها",
                  "سرویس ها",
                  "منابع",
                  "قیمت",
                  "وبلاگ",
                  "حریم خصوصی",
                  "قوانین و مقررات",
                ].map((item, index) => (
                  <a href="#" key={index} className="text-[18px] font-bold">
                    {item}
                  </a>
                ))}
              </nav>
            </div>
            <div className="flex flex-col gap-6">
              <h3 className="text-[40px] font-medium">اطلاعات تماس</h3>
              <address className="text-[18px] font-bold space-y-4">
                <p>
                  آدرس دفتر مرکزی : تهران ، خیابان سهروردی شمالی، خیابان کوشش،
                  پلاک 35، واحد 7
                </p>
                <p>شماره تماس دفتر تهران : 02188511051</p>
                <p>
                  آدرس دفتر نرم افزاری : بابلسر ، بلوار پاسداران ، پاسداران 24 ،
                  ساختمان ترنم طبقه -1
                </p>
                <p>شماره تماس دفتر بابلسر : 35279771</p>
                <p>ایمیل پشتیبانی : support@lumai.ir</p>
                <p>شبکه‌های اجتماعی:</p>
                <div className="flex gap-5">
                  <a href="#">
                    <img src="./images/instagram-logo.png" />
                  </a>
                  <a href="#">
                    <img src="./images/x-logo.png" />
                  </a>
                  <a href="#">
                    <img src="./images/telegram-logo.png" />
                  </a>
                </div>
              </address>
            </div>
            <div className="flex flex-col gap-6">
              <h3 className="text-[40px] font-medium">مجوز های رسمی</h3>
              <div className="flex gap-3">
                <img
                  src="./images/enamad.png"
                  alt="enamd logo"
                  width={125}
                  height={125}
                />
                <img
                  src="./images/zarinpal.png"
                  alt="zarinpal logo"
                  width={125}
                  height={125}
                />
                <img
                  src="./images/zarinpal.png"
                  alt="zarinpal logo"
                  width={125}
                  height={125}
                />
              </div>
            </div>
          </div>
          <p className="text-[16px] font-semibold text-[#6C757D] text-center">تمامی حقوق این سایت متعلق به نبیولا است.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
