import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import foodSector from "./../public/assets/images/15.jpg";
import logistic from "./../public/assets/images/16.jpg";
import perfumeSector from "./../public/assets/images/17.jpg";
import generalTradingSector from "./../public/assets/images/18.jpg";
import textileLaundryCare from "./../public/assets/images/19.jpg";

export function CarouselSectors() {
  //
  return (
    <Carousel
      opts={{
        align: "start",
        direction: "rtl",
        loop: true,
      }}
      orientation="horizontal"
      className="w-full max-w-8xl mx-auto"
    >
      <CarouselContent className="-mt-1 h-[200px]">
        <CarouselItem className="md:basis-1/2 lg:basis-1/3">
          {" "}
          <p className="absolute z-10 bottom-1 right-1 font-bold text-white text-6xl">
            الأغذية
          </p>
          <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero"></div>
          <Image
            src={foodSector}
            alt="transport & logistic"
            className="relative"
          />
        </CarouselItem>
        <CarouselItem className="md:basis-1/2 lg:basis-1/3">
          <p className="absolute z-10 bottom-1 right-1 font-bold text-white text-6xl">
            النقل والخدمات اللوجستية
          </p>
          <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero"></div>
          <Image
            src={logistic}
            alt="transport & logistic"
            className="relative"
          />
        </CarouselItem>
        <CarouselItem className="md:basis-1/2 lg:basis-1/3">
          <p className="absolute z-10 bottom-1 right-1 font-bold text-white text-6xl">
            العطور
          </p>
          <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero"></div>
          <Image
            src={perfumeSector}
            alt="transport & logistic"
            className="relative"
          />
        </CarouselItem>{" "}
        <CarouselItem className="md:basis-1/2 lg:basis-1/3">
          <p className="absolute z-10 bottom-1 right-1 font-bold text-white text-6xl">
            التجارة العامة
          </p>
          <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero"></div>
          <Image
            src={generalTradingSector}
            alt="transport & logistic"
            className="relative"
          />
        </CarouselItem>{" "}
        <CarouselItem className="md:basis-1/2 lg:basis-1/3">
          <p className="absolute z-10 bottom-1 right-1 font-bold text-white text-6xl">
            العناية بالملابس
          </p>
          <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero"></div>
          <Image
            src={textileLaundryCare}
            alt="transport & logistic"
            className="relative"
          />
        </CarouselItem>
      </CarouselContent>
      {/* <CarouselPrevious />
      <CarouselNext /> */}
    </Carousel>
  );
}
