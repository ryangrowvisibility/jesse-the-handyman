import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ServicesSection from "@/components/ServicesSection";
import PhotoGallery from "@/components/PhotoGallery";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Jesse The Handyman",
            description:
              "Versatile residential and commercial handyman in Merced and Modesto, CA. 8 years of experience, warranty-backed work, open 7 days a week.",
            telephone: "(209) 672-2701",
            areaServed: ["Merced, CA", "Modesto, CA"],
            openingHours: "Mo-Su 07:00-19:00",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "28",
            },
            url: "https://jesse-the-handyman.vercel.app",
            sameAs: [
              "https://yelp.com/biz/jesse-the-handyman-modesto",
            ],
          }),
        }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[oklch(0.64_0.14_55)] focus:text-white focus:rounded"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <PhotoGallery />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
