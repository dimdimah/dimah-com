"use client";

import AnnouncementBar from "@/components/site/announcement-bar";
import SiteHeader from "@/components/site/site-header";
import SiteFooter from "@/components/site/site-footer";
import MotionProvider from "@/components/site/motion-provider";
import { profileData } from "@/data/home";

export default function SiteLayout({ children }) {
  const cvUrl =
    profileData.cv_url ||
    profileData.links?.find((l) => l.text === "CV")?.url ||
    "/admin.pdf";

  return (
    <div className="min-h-screen bg-paper-2 text-ink antialiased selection:bg-clay/25">
      <AnnouncementBar />
      <SiteHeader cvUrl={cvUrl} />

      <MotionProvider>
        <main>{children}</main>
      </MotionProvider>

      <SiteFooter />
    </div>
  );
}
