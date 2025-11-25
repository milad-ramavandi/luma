import { motion } from "framer-motion";

const BackgroundFade = ({className}: {className:string}) => {
  return (
    <div className={`absolute ${className} left-1/2 -translate-x-1/2 w-[600px] -z-50`}>
      <div className="absolute w-1/2 h-1/2 to-0% left-1/2 -translate-x-1/2 bg-[#DA8FFF] blur-3xl opacity-50"></div>
      <div className="flex absolute bottom-0 left-0 w-full h-1/2">
        <div className="absolute w-1/2 h-full bottom-0 -left-15 bg-[#FF6482] blur-3xl opacity-50"></div>
        <div className="absolute w-1/2 h-full bottom-0 -right-15 bg-[#FFB340] blur-3xl opacity-50"></div>
      </div>
      <div className="absolute bottom-0 w-full h-1">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/30 rounded-full"
            style={{
              left: `${((i * 100 )/ 600) * 100}%`,
              top: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default BackgroundFade;
