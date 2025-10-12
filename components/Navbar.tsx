"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import logo from "./../public/assets/images/14.png";

import { initFlowbite } from "flowbite";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16); // change after 50px
    window.addEventListener("scroll", onScroll);
    initFlowbite();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav
      className={`fixed top-0 left-0 flex justify-between md:justify-evenly items-center w-full z-50 transition-colors space-x-7 ${
        scrolled ? "bg-secondary-color" : "bg-opacity-secondary-navbar " // after scrolling
      }`}
    >
      <div className=" w-[80px] md:w-[100px] h-[70px] flex-none">
        <a
          href={"/"}
          className=" flex items-center space-x-3 rtl:space-x-reverse"
        >
          <Image src={logo} className="size-full" alt="Alfahd Logo" />
        </a>
      </div>

      {/* //! Desktop nav */}
      <div
        className="hidden flex-2 md:flex justify-between items-center  w-full   md:w-auto p-3 lg:mr-10"
        // id="navbar-default"
      >
        <ul
          className={` flex flex-col p-4 md:p-0 mt-4  md:flex-row md:space-x-8
              md:mt-0 md:border-0 
              transition-colors
              bg-transparent
              text-lg font-bold text-white
             
              `}
        >
          <li className="">
            <a
              href={"/"}
              className=" block py-2 px-3 rounded-sm md:bg-transparent md:p-3 relative after:bg-primary-color
               after:absolute after:h-1 after:w-0 after:bottom-0
             after:left-0 hover:after:w-full after:transition-all after:duration-500 duration-500 hover:text-primary-color cursor-pointer"
              aria-current="page"
            >
              الرئيسية
            </a>
          </li>
          <li>
            <a
              href="#aboutUs"
              className="block py-2 px-3 rounded-sm md:bg-transparent md:p-3 relative after:bg-primary-color
               after:absolute after:h-1 after:w-0 after:bottom-0 hover:text-primary-color
             after:left-0 hover:after:w-full after:transition-all after:duration-500 duration-500 cursor-pointer"
            >
              من نحن
            </a>
          </li>
          <li>
            <a
              href="#sectors"
              className="block py-2 px-3 rounded-sm md:bg-transparent md:p-3 relative after:bg-primary-color
               after:absolute after:h-1 after:w-0 after:bottom-0 hover:text-primary-color
             after:left-0 hover:after:w-full after:transition-all after:duration-500 duration-500 cursor-pointer"
            >
              القطاعات
            </a>
          </li>
          <li>
            <a
              href="#partners"
              className="block py-2 px-3 rounded-sm md:bg-transparent md:p-3 relative after:bg-primary-color
               after:absolute after:h-1 after:w-0 after:bottom-0 hover:text-primary-color
             after:left-0 hover:after:w-full after:transition-all after:duration-500 duration-500  cursor-pointer"
            >
              الشركات التابعة
            </a>
          </li>
        </ul>

        <a
          className="block py-2 px-3 text-3xl text-white border-2 border-white bg-primary-color
            rounded-md  md:p-3
           relative  after:transition-all  cursor-pointer"
          href="tel:+"
        >
          19755
        </a>
      </div>

      {/* //! Mobile & Drawer Menu */}

      <div>
        <button
          className="text-white bg-primary-color hover:bg-logo  md:hidden font-medium
           rounded-lg text-sm px-3 py-2 mb-2"
          type="button"
          data-drawer-target="drawer-example"
          data-drawer-show="drawer-example"
          aria-controls="drawer-example"
          data-drawer-placement="right"
        >
          {/* <span className="sr-only">Open main menu</span> */}
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
      </div>

      <div
        className="fixed top-0 right-0 left-0 z-40 h-screen 
                  p-4 overflow-y-auto transition-transform duration-500 translate-x-full  bg-primary-color flex justify-center items-center w-80 dark:bg-gray-800"
        id="drawer-example"
        aria-labelledby="drawer-example"
        tabIndex={-1}
      >
        <ul
          className={`font-medium flex flex-col justify-center items-center p-4 md:p-0 md:space-x-8
            dark:border-gray-700
              transition-colors`}
        >
          <li>
            <a
              href={"/"}
              className="block   active:text-white text-gray-800 py-2 px-3  rounded-sm md:bg-transparent  md:p-5   "
              aria-current="page"
            >
              الرئيسية
            </a>
          </li>
          <li>
            <a
              href="#aboutUs"
              className="block py-2 px-3 active:text-white  text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  md:p-5    dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              من نحن
            </a>
          </li>{" "}
          <li>
            <a
              href="#sectors"
              className="block py-2 px-3 active:text-white text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  md:p-5    dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              القطاعات
            </a>
          </li>
          <li>
            <a
              href="#partners"
              className="block py-2 px-3 active:text-white text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  md:p-5    dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              الشركات التابعة
            </a>
          </li>
          <li>
            <a
              href="#footer"
              className="block py-2 px-3 active:text-white text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  md:p-5    dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              اتصل بنا
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
