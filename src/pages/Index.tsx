import Navbar from "@/components/revora/Navbar";
import Hero from "@/components/revora/Hero";
import Collections from "@/components/revora/Collections";
import Craftsmanship from "@/components/revora/Craftsmanship";
import Newsletter from "@/components/revora/Newsletter";
import Footer from "@/components/revora/Footer";

const Index = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <Hero />
      <Collections />
      <Craftsmanship />
      <Newsletter />
      <Footer />
    </main>
  );
};

export default Index;
