// You now have access to the current locale
import React from "react";
import { getDictionary } from "./dictionaries";
import Navbar from "@/components/Navbar";
import { CarouselSectors } from "@/components/carouselSectors";
import { EmblaCarousel } from "@/components/carouselText";
import Sectors from "@/components/sectors";
import Partners from "@/components/partners";
import Advantages from "@/components/advantages";
import Vision from "@/components/vision";
import Footer from "@/components/footer";
import TextNav from "@/components/textNav";
import Image from "next/image";

// e.g. /en-US/products -> `lang` is "en-US"
export default async function Page({
  params,
}: {
  params: Promise<{ lang: "en" | "ar" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang); // en

  return (
    <>
      <Navbar />
      {/* <TextNav /> */}

      <main>
        <section>
          <div className="h-[100vh] w-full absolute z-10  bg-opacity-secondary-hero"></div>

          <div className="h-[100vh] relative bg-[url(./../../public/assets/images/0.jpg)] bg-cover bg-center flex items-center justify-center text-white"></div>
        </section>
        {/* //! About us section */}
        <section
          id="aboutUs"
          className=" smallPaddingYaxis bg-secondary-color h-96 w-full text-white flex flex-col justify-center items-center "
        >
          <div
            className="
          text-[30px] flex flex-col md:flex-row justify-center items-center gap-[12px] font-medium    mx-auto
          lg:flex-row  lg:text-[72px] md:font-bold"
          >
            <p className="">مجموعة الفهد </p>

            <p className="">للتجارة والاستثمار</p>
          </div>
          <p className=" text-center text-[25px] mt-6 md:text-[48] ">
            {" "}
            ريادة مستمرة، ورؤية مستقبلية
          </p>
        </section>

        <Sectors />
        <Partners />
        <Advantages />
        <Vision />
      </main>
      <Footer />
    </>
  );
}
