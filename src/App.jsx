import "./App.css";
import Navbar from "./components/Navbar/Nanbar";
import HeroSection from "./pages/HeroSection";
import PopularCategories from "./pages/PopularCategories";
import SpecialDishes from "./pages/SpecialDishes";
import Testimonials from "./pages/Testimonials";
import Services from "./pages/Services";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <PopularCategories />
      <SpecialDishes />
      <Testimonials />
      <Services />
      <Footer />
    </>
  );
}

export default App;
