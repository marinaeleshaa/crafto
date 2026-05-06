"use client";
import Button from "@/components/ui/Button";
import { Icon } from "@iconify/react";
import Image from "next/image";
import  { useState } from "react";

const HomeHero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = [
    { src: "/hero/shirt.jpg", alt: "shirt image" },
    { src: "/hero/mug.jpg", alt: "mug image" },
    { src: "/hero/phone.jpg", alt: "phone cover image" },
  ];
  return (
    <div className="w-full flex flex-col justify-between items-center md:flex-row gap-5">
      {/* <HeroLeft /> */}
      <div className="lg:w-1/3 flex flex-col justify-center gap-2 relative">
        {/* <!-- Heading with gradient accent --> */}
        <div className="relative font-title tracking-wider">
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold capitalize leading-tight text-balance">
            your design made
            <span className="relative ml-4 inline-block">
              <span className="relative  z-10">real</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-pop/40 -rotate-3"></span>
            </span>
          </h1>
        </div>

        <p className="text-foreground/70 text-md leading-relaxed">
          Transform your vision into reality with our cutting-edge design
          solutions. Built for creators who demand excellence.
        </p>

        <div className="flex flex-row items-center gap-4 mt-2">
          <Button variant="pop"> Get Started</Button>

          <Button variant="link">
            Learn More
            <Icon icon="iconamoon:arrow-right-2" width="24" height="24" />
          </Button>
        </div>

        <div className="flex items-center justify-evenly gap-6 pt-4 border-t border-foreground/10">
          <div>
            <p className="text-2xl font-bold">2.5k+</p>
            <p className="text-xs text-foreground/60">Happy Clients</p>
          </div>
          <div className="w-px h-10 bg-foreground/10"></div>
          <div>
            <p className="text-2xl font-bold">98%</p>
            <p className="text-xs text-foreground/60">Satisfaction</p>
          </div>
          <div className="w-px h-10 bg-foreground/10"></div>
          <div>
            <p className="text-2xl font-bold">4.9★</p>
            <p className="text-xs text-foreground/60">Rating</p>
          </div>
        </div>
      </div>
      {/* <HeroRight /> */}
      <div className="lg:w-2/3 min-w-0">
        <div className="flex h-[40vh] md:h-[60vh] lg:h-[70vh] gap-5 min-w-0">
          {images.map((image, index) => (
            <div
              className={` relative
              transition-all duration-700 ease-in-out overflow-hidden
              ${activeIndex === index ? "flex-3" : "flex-1"}
            `}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(0)}
              key={index}
            >
              <Image
                src={image.src}
                alt={image.alt}
               fill
                className=" rounded-2xl object-cover transition-transform myTransition"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeHero;
