import {HeroSection,FeaturedProperties,DigitalSQFT,WealthBuildingClasses,InvestmentSection,TestimonialCarousel,Footer } from "../components/Hcomponents";
import { Header } from "../components/Navbar";

const Home: React.FC = () => {
  return (
    <div className="min-h-[100dvh] bg-black text-white overflow-hidden">
      <Header />
      <HeroSection />
      <FeaturedProperties />
      <DigitalSQFT />
      <WealthBuildingClasses />
      <InvestmentSection />
      <TestimonialCarousel/>
      <Footer />
    </div>
  );
};

export default Home;
