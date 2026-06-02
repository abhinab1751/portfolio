"use client";

import BannerSection from "./BannerSection";
import ProfileHeader from "./ProfileHeader";
import ContentSection from "./ContentSection";
import ContentParagraph from "./ContentParagraph";
import SectionBorder from "./SectionBorder";
import Reachout from "./Reachout";
import CallToAction from "./CallToAction";
import { Reveal } from "./Reveal";
import DiagonalPattern from "./DiagonalPattern";
import TechStackMarquee from "./TechStackMarquee";

export default function NewHeroSection() {
  const dob = new Date(2004, 7, 1);
  const now = new Date();
  const age =
    now.getFullYear() -
    dob.getFullYear() -
    (now < new Date(now.getFullYear(), dob.getMonth(), dob.getDate()) ? 1 : 0);

  return (
    <div
      className="min-h-screen transition-colors duration-300 relative"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      <div className="relative mx-auto max-w-4xl">
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />

        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          <Reveal delay={0.1}>
            <BannerSection
              bannerImage="/newyork.jpg"
              quote="Code • Create • Innovate • Repeat"
            />
          </Reveal>

          <Reveal delay={0.2}>
            <ProfileHeader
              name="Abhinaba Dey"
              age="21"
              title="AI developer • engineer"
              profileImage="/portphoto.jpg"
              socialLinks={{
                twitter: "https://x.com/abhinab1751",
                github: "https://github.com/abhinab1751",
                linkedin: "https://www.linkedin.com/in/abhinaba-d-b8bb89225/",
                resume:
                  "https://drive.google.com/file/d/1NNM3lveg7nUv0uZo4G_jalhoFWtcjetz/view?usp=sharing",
              }}
            />
          </Reveal>

          <div className="prose dark:prose-invert max-w-none">
            <div className="text-base">
              <Reveal delay={0.1}>
                <ContentSection
                  subtitle="Full-stack Developer | Software Engineer"
                  title=""
                  className="mt-6"
                >
                  <div></div>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

              <Reveal delay={0.1}>
                <ContentSection className="pb-6 sm:pb-8 pt-4 sm:pt-6 px-2 sm:px-0">
                  <ContentParagraph className="mb-2 text-base sm:text-lg font-(family-name:--font-ubuntu)">
                    <span className="font-medium dark:text-white text-black">
                      Motivated AI/ML engineering student specializing in
                      quantitative finance and machine learning, with hands-on
                      experience building end-to-end ML systems, algorithmic
                      trading models, and deployed AI applications.
                    </span>{" "}
                    Seeking opportunities to apply data-driven and quantitative
                    techniques in financial technology, algorithmic trading, or
                    AI research roles.
                  </ContentParagraph>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 pb-4 sm:pb-6">
                    <TechStackMarquee />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="font-(family-name:--font-instrument-serif) text-base sm:text-xl mb-3 opacity-50 mt-4 sm:mt-6 px-4">
                    What I Do
                  </h2>
                  <div className="px-4 space-y-3 sm:space-y-4 dark:text-white/70 text-black/70 pb-4 sm:pb-6 font-(family-name:--font-merriweather)">
                    <ContentParagraph className="text-sm sm:text-base">
                      I like building and understanding intelligent systems —
                      especially AI agents, scalable architectures, and
                      data-heavy applications. Most of my time goes into coding,
                      solving technical problems, and learning how AI and
                      finance systems can be designed at scale.
                    </ContentParagraph>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="px-4 sm:px-0">
                  <CallToAction />
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-4 sm:mt-6">
                  <Reachout
                    title="Let's connect"
                    subtitle="Find me on these platforms"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
