import { images } from "../assets/assets";
import Typewriter from "typewriter-effect";
import Tilt from "react-parallax-tilt";
import { MdOutlineDownload } from "react-icons/md";
import { FaFacebook, FaGithub } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";

const Hero = () => {
  return (
    <>
      <div className="container py-20 mt-25 md:py-10 flex items-center h-auto lg:min-h-[calc(110vh-185px)] lg:max-h-200 w-full overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-8 lg:gap-10 items-center justify-between w-full">
          <div className="w-full text-base lg:text-xl">
            <p className="mb-3">Hello I am Dilip Bist</p>
            <div className="text-4xl md:text-5xl lg:text-6xl font-bold">
              <Typewriter
                options={{
                  strings: ["Frontend Developer", "React Developer"],
                  autoStart: true,
                  loop: true,
                }}
              />
            </div>
            <div className="flex flex-col gap-4 mt-3">
              <p>
                Frontend/WordPress Developer with 1 year of professional
                experience building responsive and user-focused web applications
                using HTML, CSS, JavaScript, Bootstrap, jQuery, and WordPress.
                Experienced in delivering real-world client projects,
                translating UI designs into scalable interfaces, and optimizing
                performance across modern browsers.
              </p>

              <p>
                Currently expanding expertise in React.js and modern frontend
                development practices, focusing on component-based architecture,
                reusable UI development, and building dynamic single-page
                applications.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="/public/Dilip_React_CV.pdf"
                download="Dilip_Bist_CV.pdf"
                className="flex gap-3 items-center text-base font-medium cursor-pointer border-secondary border text-secondary px-4 py-2 rounded-full w-max hover:text-primary hover:bg-secondary transition-all duration-500"
              >
                Download CV
                <MdOutlineDownload />
              </a>

              <div className="flex items-center gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=100010316410954"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full border border-secondary text-secondary flex items-center justify-center hover:text-primary hover:bg-secondary transition-all duration-500 "
                >
                  <FaFacebook />
                </a>
                <a
                  href="https://github.com/DilipBist"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full border border-secondary text-secondary flex items-center justify-center hover:text-primary hover:bg-secondary transition-all duration-500 "
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/dilip-bist-9a6734278/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full border border-secondary text-secondary flex items-center justify-center hover:text-primary hover:bg-secondary transition-all duration-500 "
                >
                  <IoLogoLinkedin />
                </a>
              </div>
            </div>
          </div>
          <div className="w-full flex items-center justify-center">
            <Tilt>
              <img
                src={images.profile_img}
                alt="profile-image"
                className="h-65 w-65 sm:h-90 sm:w-90 md:h-100 md:w-100 lg:w-110 lg:h-110 rounded-full border-2 border-secondary object-cover cursor-pointer "
                loading="lazy"
              />
            </Tilt>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
