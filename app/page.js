import { Suspense } from "react";
import HeaderPro from "@/components/HeaderPro";
import FooterPro from "@/components/FooterPro";
import HeroPro from "@/components/HeroPro";
import StatsSection from "@/components/StatsSection";
import ProcessSectionPro from "@/components/ProcessSectionPro";
import ProofSection from "@/components/ProofSection";
import TestimonialsWall from "@/components/TestimonialsWall";
import BlogSection from "@/components/BlogSection";
import GMBIntakeFormPro from "@/components/GMBIntakeFormPro";

export default function Page() {
  return (
    <>
      <Suspense fallback={<div className="h-16" />}>
        <HeaderPro />
      </Suspense>
      <main>
        <HeroPro />
        <StatsSection />
        <ProcessSectionPro />
        <ProofSection />
        <TestimonialsWall />
        <BlogSection />
        <GMBIntakeFormPro />
      </main>
      <FooterPro />
    </>
  );
}
