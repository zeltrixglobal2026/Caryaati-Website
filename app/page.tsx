import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing"; // Import here
import Process from "@/components/Process";
import Features from "@/components/Features";
import Challenges from "@/components/Challenges";
import Section07 from "@/components/Section07";
import SectionSuccess from "@/components/SectionSuccess"; // Import here
import SectionEnhance from "@/components/SectionEnhance";
import PricingCard from "@/components/PricingCard";
import SectionSteps from "@/components/SectionSteps";
import SectionLeads from "@/components/SectionLeads";
import FeaturesGrid from "@/components/FeaturesGrid";
import ProFeatures from "@/components/ProFeatures"; // Import here
import SectionAI from "@/components/SectionAI"; // Import here
import CaryaatiOffer from "@/components/CaryaatiOffer"; // Import here
import CaryaatiFeatures from "@/components/CaryaatiFeatures"; // Import here
import Footer from "@/components/Footer"; // Import here


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Pricing /> {/* Add here */}
      <Process /> {/* Add here */}
      <Features /> {/* Add here */}
      <Challenges /> {/* Add here */}
      <Section07 /> {/* Add here */}
      <SectionSuccess /> {/* Add here */}
      <SectionEnhance /> {/* Add here */}
      <PricingCard /> {/* Add here */}
      <SectionSteps /> {/* Add here */}
      <PricingCard /> {/* Add here */}
      <SectionLeads /> {/* Add here */}
      <FeaturesGrid /> {/* Add here */}
      <ProFeatures /> {/* Add here */}
      <PricingCard /> {/* Add here */}
      <SectionAI /> {/* Add here */}
      <CaryaatiOffer /> {/* Add here */}
      <CaryaatiFeatures /> {/* Add here */}
      <Footer /> {/* Add here */}
    </main>
  );
}