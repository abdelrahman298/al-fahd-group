import { FaWhatsapp, FaLocationArrow } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import Logo from "@/public/assets/images/14.png";
import Image from "next/image";
const Footer = () => {
  return (
    <footer
      id="footer"
      className=" bg-secondary-color py-20 md:py-10 md:px-6 xl:px-80 text-white"
    >
      <div className="flex flex-col md:flex-row lg:justify-between md:justify-evenly items-center">
        <div id="contactUs" className=" mb-10 md:mb-0">
          <ul className="flex flex-col justify-center items-start">
            <li className="flex flex-row justify-center items-center gap-2 text-lg mb-4">
              <FaWhatsapp />

              {/* <!-- Phone number --> */}
              <a
                href={"https://wa.me/201234567890"}
                target="_blank"
                className="font-medium text-lg  "
              >
                +20 123 456 7890
              </a>
            </li>
            <li className="flex flex-row justify-center items-center gap-2 text-lg mb-4">
              <IoMdMail />

              {/* <!-- Email --> */}
              <p className="font-medium text-lg ">bsamaalkawit@gmail.com</p>
            </li>
            <li className="flex flex-row justify-center items-center gap-2 text-lg mb-4">
              <FaLocationArrow />

              {/* <!-- Location --> */}
              <a
                // href={"بغداد، زيونه، مقابل مول دريم سيتي"}
                target="_blank"
                className="font-medium text-lg  "
              >
                بغداد، زيونه، مقابل مول دريم سيتي
              </a>
            </li>
          </ul>
        </div>
        <div id="logo">
          <Image
            src={Logo}
            alt="Logo"
            className=" h-28 w-32   lg:h-48 lg:w-56"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
