import { CiFaceSmile } from "react-icons/ci";
import { IoClose, IoCodeSlashOutline, IoHomeOutline } from "react-icons/io5";

import { PiContactlessPaymentThin } from "react-icons/pi";
import { TbBrandProducthunt } from "react-icons/tb";
import ThemeToggle from "./ThemeToggle";
import { RiMenu3Line } from "react-icons/ri";
import { useState } from "react";

const Header = () => {
  const navLinks = [
    {
      name: "Home",
      href: "#home",
      icon: <IoHomeOutline />,
    },
    {
      name: "About",
      href: "#about",
      icon: <CiFaceSmile />,
    },
    {
      name: "Projects",
      href: "#projects",
      icon: <TbBrandProducthunt />,
    },
    {
      name: "Contact",
      href: "#contact",
      icon: <PiContactlessPaymentThin />,
    },
    {
      name: "Portfolio Code",
      href: "#",
      icon: <IoCodeSlashOutline />,
    },
  ];

  const [hideMenu, setHideMenu] = useState(true);

  return (
    <>
      <header className="border-b border-[rgba(128,128,128,0.2)] h-25 flex items-center justify-center">
        <div className="radial-gradient h-full w-full absolute left-0 top-0 z-[-1] opacity-[0.15]"></div>
        <nav className="container flex items-center justify-between gap-5">
          {/* logo */}
          <div className="flex items-center gap-2">
            <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold font-playfair">D</h3>
            <a
              href="mailto:dilipbist879@gmail.com"
              className="text-base hover:underline"
            >
              dilipbist879@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-5">
            <ul
              className={`fixed min-w-[320px] right-0 top-0 h-dvh z-50 bg-primary px-5 pt-15 py-5 lg:static flex flex-col gap-5 lg:items-center lg:h-auto lg:flex-row lg:p-0 lg:bg-transparent transition-all duration-500 ${hideMenu && "right-[-100%]"}`}
            >
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 hover:text-border transition-all duration-300"
                  >
                    <span className="text-sm">{link.icon}</span>
                    {link.name}
                  </a>
                </li>
              ))}

              <button
                className="absolute top-4 right-4 text-3xl lg:hidden"
                onClick={() => {
                  setHideMenu(!hideMenu);
                }}
              >
                <IoClose />
              </button>
            </ul>
            {/* dark light mode btn  */}
            <ThemeToggle />

            <button
              className="text-3xl lg:hidden cursor-pointer"
              onClick={() => {
                setHideMenu(!hideMenu);
              }}
            >
              <RiMenu3Line />
            </button>
          </div>
        </nav>
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40 -z-10">
          <p
            className="
                text-[clamp(80px,12vw,200px)]
                font-bold
                tracking-[20px]
                text-transparent
                animate-scale-rotate
                font-chakra
            "
            style={{ WebkitTextStroke: "1px #8750f7" }}
          >
            Dilip
          </p>
        </div>
      </header>
    </>
  );
};

export default Header;
