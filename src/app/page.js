import Navbar from "@/component/Navbar";
import HeroSection from "@/component/landing/HeroSection";
import FeatureHighlights from "@/component/landing/FeatureHighlights";
import CourseGrid from "@/component/landing/CourseGrid";
import CTASection from "@/component/landing/CTASection";
import Footer from "@/component/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <HeroSection />
      <FeatureHighlights />
      <CourseGrid />
      <CTASection />
      <Footer />
    </div>
  );
}
