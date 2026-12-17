import { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { QuoteSection } from "@/components/site/quote-section";
import { TopBar } from "@/components/site/top-bar";
import { GalleryClient } from "@/components/site/gallery-client";
import { BASELINE_META } from "@/lib/seo/baseline-meta";

const meta = BASELINE_META["/gallery/"];

export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  alternates: { canonical: "/gallery/" },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: "/gallery/",
  },
};

export default function GalleryPage() {
  return (
    <main className="page-shell bg-[#fcfdfe]">
      <TopBar />
      <Nav />
      <GalleryClient />
      <QuoteSection />
      <Footer />
    </main>
  );
}
