import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HomeSearch from "../components/HomeSearch";
import GameCategories from "../components/GameCategories";
import GameCards from "../components/GameCards";
import FeaturedGames from "../components/FeaturedGames";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HomeSearch />
      <GameCategories />
      <GameCards />
      <FeaturedGames />
      <Footer />
    </>
  );
}