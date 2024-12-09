"use client";
import { Button } from "./ui/button";
import Image from "next/image";
import web_designing from "@/assets/web_designing.png";
import works from "@/assets/works.png";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import AvatarCircles from "./magicui/avatar-circles";
import NumberTicker from "./magicui/number-ticker";
import Link from "next/link";
import React from "react";

const avatarUrls = [
  "https://github.com/rushabhcodes.png",
  "https://github.com/harm04.png",
  "https://res.cloudinary.com/dffovm6ig/image/upload/v1733752226/he_si6eok.jpg",
  "https://res.cloudinary.com/dffovm6ig/image/upload/v1733751902/Legalconsultio_uyekru.png",
];

export const Hero = () => {
  const words = [
    "FINEST",
    "CREATIVE",
    "INNOVATIVE",
    "DYNAMIC",
    "SMART",
    "EFFICIENT",
    "RELIABLE",
    "CUSTOM",
    "UNIQUE",
    "IMPACTFUL",
  ];
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000);
    // Clean up interval on unmount
    return () => clearInterval(interval);
  }, []);
  return (
    <section id="hero">
      <div className="pl-0 md:pl-8 relative container grid lg:grid-cols-4 place-items-center py-12 md:py-20 gap-10">
        <div className="text-center lg:text-start space-y-6 col-span-3">
          <main className="text-5xl md:text-7xl font-bold">
            <h1 className="inline">
              <span>THE DIGITAL </span>
              <div className="mt-2 mr-2 h-14 w-56 inline-block relative bg-gradient-to-r dark:from-transparent dark:to-indigo-700 from-white to-indigo-700 object-right-top">
                <ArrowTopRightIcon className="h-8 w-8 inline-block absolute -top-3 -right-3 text-background bg-foreground rounded-full" />
              </div>
              <span className="inline bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
                AGENCY
              </span>{" "}
            </h1>{" "}
            FOR{" "}
            <h2 className="inline">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={words[index]}
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  transition={{ duration: 0.5 }}
                  className="inline bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text text-center tracking-[-0.02em] drop-shadow-sm md:leading-[5rem]"
                >
                  {words[index]}
                </motion.div>
              </AnimatePresence>{" "}
              SOLUTIONS
            </h2>
          </main>
        </div>

        {/* Hero cards sections */}
        <div className=" col-span-1 lg:absolute z-10 lg:-rotate-90 lg:gap-10 lg:right-0">
          {/* <HeroCards /> */}
          <div className="flex justify-center items-center gap-10">
            <div>
              <div className="font-extrabold text-3xl">
                <NumberTicker value={4} />
              </div>
              <div>
                <span className="block">PROJECTS</span> COMPLETED
              </div>
            </div>
            <div>
              <div className="font-extrabold text-3xl">
                <NumberTicker value={3} />+
              </div>
              <div>
                <span className="block">YEARS</span>EXPERIENCE
              </div>
            </div>
          </div>
        </div>

        {/* Shadow effect */}
        {/* <div className="shadow"></div> */}
      </div>
      <div className="flex gap-4">
        <Link href={"#testimonials"}>
          <Button className="gap-2 rounded-full">
            Reviews{" "}
            <ArrowTopRightIcon className="w-6 h-6 p-1 text-background bg-foreground rounded-full" />
          </Button>
        </Link>
        <AvatarCircles numPeople={2} avatarUrls={avatarUrls} />
      </div>
      <div className="grid lg:grid-cols-2 gap-10 py-10">
        <div className="relative h-96 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500  rounded-3xl">
          <span className="absolute right-0 p-4 text-xl">
            WORKS{" "}
            <ArrowTopRightIcon className="h-6 w-6 inline-block -top-3 -right-3 text-background bg-foreground rounded-full" />
          </span>
          <Image
            src={works}
            alt={""}
            className="flex justify-center items-center pt-6 pl-16 "
            height={400}
            width={400}
          ></Image>
        </div>
        <div className="h-96 relative bg-gradient-to-r from-[#F596D3]  to-[#D247BF] rounded-3xl lg:-top-16">
          <Link href={"#services"}>
            <span className="absolute right-0 p-4 text-xl">
              SERVICES{" "}
              <ArrowTopRightIcon className=" h-6 w-6 inline-block -top-3 -right-3 text-background bg-foreground rounded-full" />
            </span>
            <Image
              src={web_designing}
              alt={""}
              className="flex justify-center items-center pt-10 pl-10 "
              height={500}
              width={500}
            ></Image>
          </Link>
        </div>
      </div>
    </section>
  );
};
