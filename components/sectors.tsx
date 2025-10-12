import React from "react";
import Image from "next/image";
import foodSector from "./../public/assets/images/15.jpg";
import logistic from "./../public/assets/images/16.jpg";
import perfumeSector from "./../public/assets/images/17.jpg";
import generalTradingSector from "./../public/assets/images/18.jpg";
import textileLaundryCare from "./../public/assets/images/19.jpg";

const Sectors = () => {
  return (
    <section id="sectores" className=" smallPaddingYaxis px-6 md:py-24">
      <div>
        {/* <h1 className="max-w-fit mx-auto text-6xl font-medium mb-3">
        {" "}
        القطاعات والخدمات
      </h1> */}

        <div
          id="mainContent"
          className="flex flex-wrap justify-center  items-center gap-6 "
        >
          <div id="itemContent" className="">
            <figure className="relative max-w-sm  duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 transition-all group">
              <div className="w-full  h-full absolute z-30  bg-opacity-secondary-hero rounded-lg  transition-all group-hover:bg-inherit "></div>
              <a href="#" className="">
                <Image
                  className="w-[275px] h-[183px] rounded-lg"
                  src={generalTradingSector}
                  alt="image description"
                />
              </a>
              <figcaption className="absolute z-40 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">التجارة العامة</p>
              </figcaption>
            </figure>
          </div>
          <div id="itemContent" className="">
            <figure className="relative max-w-sm transition-all duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 group ">
              <div className="w-full  h-full absolute    bg-opacity-secondary-hero rounded-lg transition-all group-hover:bg-inherit"></div>
              <a href="#">
                <Image
                  className=" w-[275px] h-[183px] rounded-lg"
                  src={foodSector}
                  alt="image description"
                />
              </a>
              <figcaption className="absolute  px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">الأغذية</p>
              </figcaption>
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm transition-all duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 group">
              <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero rounded-lg group-hover:bg-inherit"></div>
              <a href="#">
                <Image
                  className="w-[275px] h-[183px] rounded-lg"
                  src={logistic}
                  alt="image description"
                />
              </a>
              <figcaption className="absolute z-10 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">النقل والخدمات اللوجستية</p>
              </figcaption>
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm transition-all duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 group">
              <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero rounded-lg group-hover:bg-inherit"></div>

              <a href="#">
                <Image
                  className=" w-[275px] h-[183px] rounded-lg"
                  src={perfumeSector}
                  alt="image description"
                />
              </a>

              <figcaption className="absolute z-10  px-4 text-lg text-white bottom-6 ">
                <p className="text-3xl font-bold">العطور</p>
              </figcaption>
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm transition-all duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 group ">
              <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero rounded-lg group-hover:bg-inherit "></div>

              <a href="#">
                <Image
                  className="w-[275px] h-[183px] rounded-lg"
                  src={textileLaundryCare}
                  alt="image description"
                />
              </a>
              <figcaption className="absolute z-10 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">العناية بالملابس</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sectors;
