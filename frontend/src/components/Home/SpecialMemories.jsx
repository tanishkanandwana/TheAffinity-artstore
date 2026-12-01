import React from "react";
import { motion } from "framer-motion";

const memories = [
  {
    image: "memories1.webp",
    title: "",
    desc: ""
  },
  {
    image: "memories2.webp",
    title: "",
    desc: ""
  },
  {
    image: "memories5.webp",
    title: "",
    desc: ""
  },
  {
    image: "memories4.webp",
    title: "",
    desc: ""
  },
  {
    image: "memories6.webp",
    title: "",
    desc: ""
  },
   {
    image: "memories12.webp",
    title: "",
    desc: ""
  },
     {
    image: "memories9.webp",
    title: "",
    desc: ""
  },

   {
    image: "memories7.webp",
    title: "",
    desc: ""
  },
    {
    image: "memories8.webp",
    title: "",
    desc: ""
  },
    {
    image: "memories11.webp",
    title: "",
    desc: ""
  }

];

const SpecialMemories = () => {
  return (
    <div className="relative py-20 overflow-hidden">

      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/gift-wrapping-woman-tie-a-white-ribbon-bow.mp4"
        loading="lazy"
  decoding="async"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10">

        <h2
          className="text-center text-l md:text-2xl text-white mb-4"
          style={{ fontFamily: "'Cinzel Decorative', cursive" }}
        >
          Every shot tells a story
        </h2>

        <p
          className="text-center text-[#f5e6da] mb-12"
          style={{ fontFamily: "'Marcellus', serif" }}
        >
          
        </p>

        {/* Sliding Cards */}
        <div className="overflow-hidden">

          <motion.div
            className="flex gap-6 w-max"
            animate={{
              x: ["0%", "-50%"]
            }}
            transition={{
              repeat: Infinity,
              duration: 25,
              ease: "linear"
            }}
          >
            {[...memories, ...memories].map((item, index) => (
              <div
                key={index}
                className="w-[260px] md:w-[320px]
                rounded-3xl
                overflow-hidden
                bg-white/10
                backdrop-blur-md
                border border-white/20
                shadow-2xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
  decoding="async"
                  className="h-64 w-full object-cover"
                />

                <div className="p-4">
                  <h3
                    className="text-xl text-white mb-2"
                    style={{
                      fontFamily: "'Cinzel Decorative', cursive"
                    }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-[#f5e6da] text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default SpecialMemories;