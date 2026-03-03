// git add .
// git commit -m "Add new project / update component"
// git push origin main

import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SkillCard from "./components/SkillCard";
import { skills } from "./data/skills";

const App = () => {
  return (
    <>
      <div>
        <Header />
        <Hero />
        {/* ======= Skills section ============ */}
        <section className="py-15 lg:py-25 bg-liner-g">
          <div className="container">
            <h3 className="text-[clamp(44px,5vw,68px)] font-bold text-center ">My Skills</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6 lg:gap-8 2xl:gap-10 mt-10">
              {
                skills.map((skill, index) => (
                  <SkillCard key={index} skill={skill}/>
                ))
              }
            </div>
          </div>
        </section>
        {/* ======= Skills section ============ */}
        {/* ============= Projects Section ============== */}
        <section>
          <h3>Projects Section</h3>
        </section>
        {/* ============= Projects Section ============== */}

        {/* ============ About Details Section =============== */}
        <section>
          <h3>About Description</h3>
        </section>
        {/* ============ About Details Section =============== */}

        {/* *********** Contact section ************ */}
        <div>
          <div>
            <h3>Contact Left</h3>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
        {/* *********** Contact section ************ */}

        <Footer />
      </div>
    </>
  );
};

export default App;
