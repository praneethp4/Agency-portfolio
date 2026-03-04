import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Services from "@/components/Services";
import DemoWebsites from "@/components/DemoWebsites";
import IndustryTemplates from "@/components/IndustryTemplates";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Problem />
                <Solution />
                <Services />
                <HowItWorks />
                <DemoWebsites />
                <IndustryTemplates />
                <Pricing />
                <Benefits />
                <Testimonials />
                <CTA />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
