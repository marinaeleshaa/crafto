"use client";
import Button from "@/components/ui/Button";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useState } from "react";

interface CardProps {
  imgSrc: string;
  title: string;
  description: string;
  price: number;
}

const EmptyHeart = () => <Icon icon="line-md:heart" className="w-8 h-8" />;
const FullHeart = () => (
  <Icon icon="line-md:heart-filled" className="w-8 h-8" />
);
const EmptyCart = () => (
  <Icon icon="ph:shopping-cart-simple" className="w-8 h-8" />
);
const FullCart = () => <Icon icon="bi:cart-check-fill" className="w-8 h-8" />;

const Card = ({ imgSrc, title, description, price }: CardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isCart, setIsCart] = useState(false);

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
  };
  const handleCart = () => {
    setIsCart(!isCart);
  };

  return (
    <div className="card cursor-pointer group hover:-translate-y-2 myTransition z-20 bg-secondary rounded-4xl flex flex-col justify-between relative p-3">
      {/* <!-- card decoration --> */}
      <span className="absolute w-20 h-20 rounded-full bg-background z-10 -bottom-1 -right-2"></span>

      {/* <!-- image --> */}
      <div className="relative z-15 rounded-3xl overflow-hidden w-full">
        <Image
          src="/hero/phone.jpg"
          alt="phone cover image"
          width={500}
          height={500}
          className="w-full  group-hover:scale-110 group-hover:rotate-6 myTransition h-56 object-cover"
        />
        <span className="absolute inset-0 h-0 opacity-0 group-hover:opacity-100 group-hover:h-full transition-all duration-500 bg-linear-to-br from-primary/50 to-pop/40 text-pop-foreground px-2 py-1 text-sm rounded-bl-2xl"></span>
      </div>

      {/* <!-- content --> */}
      <div className="flex p-4 pr-0 justify-between items-start relative gap-3 z-20">
        {/* <!-- info --> */}
        <div className="space-y-2 relative w-full">
          <h2 className="text-xl text-secondary-foreground capitalize font-bold">
            {title}
          </h2>
          <p className="text-secondary-foreground/70 text-sm line-clamp-3">
            {description}
          </p>

          <span className="font-bold  text-secondary-foreground text-lg">
            {price} <span className="font-normal align-super text-sm">L.E</span>
          </span>
        </div>
        {/* <!-- wishlist --> */}
        <div>
          <Button variant="icon" onClick={handleFavorite}>
            {isFavorite ? <FullHeart /> : <EmptyHeart />}
          </Button>
        </div>
      </div>

      {/* <!-- add to cart --> */}
      <div className="absolute shadow-xl w-16 h-16 rounded-full bg-secondary z-21 bottom-1 right-0 flex items-center justify-center">
        <Button
          onClick={handleCart}
          variant="icon"
          extraClasses="text-secondary-foreground/80 hover:text-secondary-foreground hover:scale-105 myTransition"
        >
          {isCart ? <FullCart /> : <EmptyCart />}
        </Button>
      </div>
    </div>
  );
};

export default Card;
