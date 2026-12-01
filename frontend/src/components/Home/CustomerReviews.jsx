import React from "react";
import { motion } from "framer-motion";

const memories = [
  {
    image: "review6.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review10.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review2.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review3.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review8.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review4.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review5.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review1.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review7.webp",
     clientName: "",
    title: "",
    desc: ""
  },
  {
    image: "review8.webp",
     clientName: "",
    title: "",
    desc: ""
  }

];

const CustomerReviews = () => {
  return (
    <div className="relative py-20 overflow-hidden bg-transparent">

      {/* Background Video */}    
      {/* <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/gift-wrapping-woman-tie-a-white-ribbon-bow.mp4"
        autoPlay
        muted
        loop
        playsInline
      /> */}

      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black/55" /> */}

      <div className="relative z-10">

        <h2
          className="text-center text-xl md:text-3xl text-white mb-4"
          style={{ fontFamily: "'Cinzel Decorative', cursive" }}
        >
       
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
                className="relative w-[260px] md:w-[320px]
                rounded-3xl
                overflow-hidden
                bg-white/10
                backdrop-blur-md
                border border-white/20
                shadow-2xl"
              >
                {item.clientName && (
  <span
    className="
      absolute top-3 right-3 z-20
      bg-[#661638]
      text-white
      px-4 py-1
      text-sm
      rounded-full
    "
  >
    {item.clientName}
  </span>
)}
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

export default CustomerReviews;