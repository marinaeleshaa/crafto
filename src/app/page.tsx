import Card from "@/components/features/collection/components/Card";
import HomeHero from "@/components/features/home/components/HomeHero";
import ThemeToggle from "@/components/shared/theme/ThemeToggle";


export default function Home() {
  return (
    <div className="">
      <ThemeToggle />
      <HomeHero />
      <div className="w-80 ">

     <Card  title="test product title" description="test product description Lorem ipsum dolor sit, amet consectetur adipisicing elit. Atque, illo. " imgSrc="/hero/phone.jpg" price={100}/>
      </div>
    </div>
  );
}

