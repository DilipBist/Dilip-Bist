// git add .
// git commit -m "Add new project / update component"
// git push origin main

import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";

const App = () => {
  return (
    <>
      <div>
        <Header />
        <Hero />
        {/* ======= Skills section ============ */}
        <section className="py-15 lg:py-40 bg-liner-g">
          <div className="container">
            <h3 className="text-[clamp(44px,5vw,68px)] font-bold text-center ">Skills</h3>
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
