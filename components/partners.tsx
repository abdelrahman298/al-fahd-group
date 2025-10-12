import React from "react";
import Image from "next/image";

import majdi from "./../public/assets/images/5.png";
import micky from "./../public/assets/images/6.png";
import fun from "./../public/assets/images/8.png";
import maalem from "./../public/assets/images/9.jpg";
import Abraj from "./../public/assets/images/11.jpg";

const Partners = () => {
  return (
    <section
      id="partners"
      className="smallPaddingYaxis px-6 md:py-24 bg-opacity-primary-color"
    >
      <h1 className="max-w-fit mx-auto  sectionTitleSM  md:text-6xl font-bold mb-12">
        {" "}
        شركاء النجاح
      </h1>
      <div>
        <div
          id="mainContent"
          className="flex flex-wrap justify-center items-center gap-6 "
        >
          <div id="itemContent" className="">
            <figure className="relative max-w-sm  duration-700  filter border-[1.5px] rounded-4xl border-[var(--color-secondary-color)]  p-4">
              {/* <div className="w-full  h-full absolute z-30  bg-opacity-secondary-hero rounded-lg  transition-all group-hover:bg-inherit "></div> */}

              <Image
                className="w-[126px] h-[105px] rounded-lg"
                src={majdi}
                alt="image description"
              />

              {/* <figcaption className="absolute z-40 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">MAJDI</p>
              </figcaption> */}
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm  duration-700  filter border-[1.5px] rounded-4xl border-[var(--color-secondary-color)]  p-4">
              {/* <div className="w-full  h-full absolute z-30  bg-opacity-secondary-hero rounded-lg  transition-all group-hover:bg-inherit "></div> */}

              <Image
                className="w-[126px] h-[105px] rounded-lg"
                src={micky}
                alt="image description"
              />

              {/* <figcaption className="absolute z-40 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">MAJDI</p>
              </figcaption> */}
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm  duration-700  filter border-[1.5px] rounded-4xl border-[var(--color-secondary-color)]  p-4">
              {/* <div className="w-full  h-full absolute z-30  bg-opacity-secondary-hero rounded-lg  transition-all group-hover:bg-inherit "></div> */}

              <Image
                className="w-[126px] h-[105px] rounded-lg"
                src={fun}
                alt="image description"
              />

              {/* <figcaption className="absolute z-40 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">MAJDI</p>
              </figcaption> */}
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm  duration-700  filter border-[1.5px] rounded-4xl border-[var(--color-secondary-color)]  p-4">
              {/* <div className="w-full  h-full absolute z-30  bg-opacity-secondary-hero rounded-lg  transition-all group-hover:bg-inherit "></div> */}

              <Image
                className="w-[126px] h-[105px] rounded-lg"
                src={maalem}
                alt="image description"
              />

              {/* <figcaption className="absolute z-40 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">MAJDI</p>
              </figcaption> */}
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm  duration-700  filter border-[1.5px] rounded-4xl border-[var(--color-secondary-color)]  p-4">
              {/* <div className="w-full  h-full absolute z-30  bg-opacity-secondary-hero rounded-lg  transition-all group-hover:bg-inherit "></div> */}

              <Image
                className="w-[126px] h-[105px] rounded-lg"
                src={Abraj}
                alt="image description"
              />

              {/* <figcaption className="absolute z-40 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">MAJDI</p>
              </figcaption> */}
            </figure>
          </div>
          {/* <div id="itemContent" className="">
            <figure className="relative max-w-sm transition-all duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 group ">
              <div className="w-full  h-full absolute    bg-opacity-secondary-hero rounded-lg transition-all group-hover:bg-inherit"></div>
              <a href="#">
                <Image
                  className=" w-[275px] h-[183px] rounded-lg"
                  src={micky}
                  alt="image description"
                />
              </a>
              <figcaption className="absolute  px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">Mickey</p>
              </figcaption>
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm transition-all duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 group">
              <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero rounded-lg group-hover:bg-inherit"></div>
              <a href="#">
                <Image
                  className="w-[275px] h-[183px] rounded-lg"
                  src={fun}
                  alt="image description"
                />
              </a>
              <figcaption className="absolute z-10 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">FN by FN</p>
              </figcaption>
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm transition-all duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 group">
              <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero rounded-lg group-hover:bg-inherit"></div>

              <a href="#">
                <Image
                  className=" w-[275px] h-[183px] rounded-lg"
                  src={maalem}
                  alt="image description"
                />
              </a>

              <figcaption className="absolute z-10  px-4 text-lg text-white bottom-6 ">
                <p className="text-3xl font-bold">Maalem</p>
              </figcaption>
            </figure>
          </div>{" "}
          <div id="itemContent" className="">
            <figure className="relative max-w-sm transition-all duration-700 cursor-pointer filter hover:scale-110 hover:-translate-y-3 group ">
              <div className="w-full  h-full absolute z-5  bg-opacity-secondary-hero rounded-lg group-hover:bg-inherit "></div>

              <a href="#">
                <Image
                  className="w-[275px] h-[183px] rounded-lg"
                  src={Abraj}
                  alt="image description"
                />
              </a>
              <figcaption className="absolute z-10 px-4 text-lg text-white bottom-6">
                <p className="text-3xl font-bold">Abraj Al-Kuwait</p>
              </figcaption>
            </figure>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Partners;
