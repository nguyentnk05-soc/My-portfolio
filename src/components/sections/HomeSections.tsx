import { Column, IconButton, Row } from "@once-ui-system/core";
import {
  type AestheticName,
  aesthetic,
  aesthetics,
  display,
  homeSections,
  social,
} from "@/resources";
import { Newsletter } from "@/components";
import { Projects } from "@/components/work/Projects";
import type { HomeSection } from "@/types";
import { galleryIsPublic } from "@/utils/gallerySeo";
import { isRouteEnabled } from "@/utils/routes";
import { ContactStrip } from "./ContactStrip";
import { GalleryMarquee } from "./GalleryMarquee";
import { HeroCentered } from "./HeroCentered";
import { HeroSplit } from "./HeroSplit";
import { HeroStatement } from "./HeroStatement";
import { HeroTerminal } from "./HeroTerminal";
import { PostsFeatured } from "./PostsFeatured";
import { PostsGrid } from "./PostsGrid";
import { PostsList } from "./PostsList";
import { Ticker } from "./Ticker";
import { WorkBento } from "./WorkBento";
import { WorkIndex } from "./WorkIndex";

function Section({ section }: { section: HomeSection }) {
  switch (section.type) {
    case "hero":
      if (section.variant === "statement") return <HeroStatement />;
      if (section.variant === "split") return <HeroSplit />;
      if (section.variant === "terminal") return <HeroTerminal />;
      return <HeroCentered />;
    case "ticker":
      return <Ticker />;
    case "work":
    case "work":
      if (section.range?.[0] && section.range[0] > 1) return null;
      return (
        <Column
          fillWidth
          maxWidth="m"
          radius="l"
          overflow="hidden"
          border="neutral-alpha-medium"
          className="profile-card-hover"
          style={{ position: "relative" }}
        >
          <style>{`
            .profile-card-hover {
              transition: box-shadow 0.3s ease, border-color 0.3s ease;
            }
            .profile-card-hover:hover {
              box-shadow: 0 0 40px rgba(56, 189, 248, 0.3);
              border-color: rgba(56, 189, 248, 0.6);
            }
            .profile-social-row {
              position: absolute;
              bottom: 11%;
              left: 24.5%;
              transform: translateX(-50%);
              display: flex;
              align-items: center;
              gap: 12px;
            }
            .profile-social-icon {
              transition: transform 0.2s ease, color 0.2s ease;
            }
            .profile-social-icon:hover {
              transform: translateY(-3px) scale(1.15);
            }

            /* Tối ưu riêng cho điện thoại */
            @media (max-width: 768px) {
              .profile-social-row {
                position: static;
                transform: none;
                justify-content: center;
                gap: 16px;
                padding: 12px 0;
                width: 100%;
                background: rgba(10, 15, 28, 0.6);
                border-top: 1px solid rgba(255, 255, 255, 0.08);
              }
            }
          `}</style>

          <img
            src="/images/projects/project-01/in4.jpg"
            alt="Trần Ngọc Khôi Nguyên Profile"
            style={{
              width: "100%",
              display: "block",
            }}
          />

          <Row className="profile-social-row">
            {social.map(
              (item) =>
                item.link && (
                  <IconButton
                    key={item.name}
                    href={item.link}
                    icon={item.icon}
                    tooltip={item.name}
                    size="m"
                    variant="ghost"
                    className="profile-social-icon"
                  />
                ),
            )}
          </Row>
        </Column>
      );
    case "posts":
      if (section.variant === "list")
        return <PostsList range={section.range} />;
      if (section.variant === "featured")
        return <PostsFeatured range={section.range} />;
      return <PostsGrid range={section.range} />;
    case "gallery":
      return <GalleryMarquee count={section.count} />;
    case "contact":
      return <ContactStrip />;
    case "newsletter":
      return <Newsletter />;
  }
}

// Sections that list posts or projects link into /blog or /work, so they leave the home page
// when that route is switched off in `routes`. The gallery strip leaves while the gallery isn't
// public (switched off or behind a password).
function linksToEnabledRoute(section: HomeSection) {
  if (section.type === "work") return isRouteEnabled("/work");
  if (section.type === "posts") return isRouteEnabled("/blog");
  if (section.type === "gallery") return galleryIsPublic();
  return true;
}

function sectionsFor(name: AestheticName): HomeSection[] {
  const sections =
    homeSections.length > 0 ? homeSections : aesthetics[name].home;
  return sections.filter(linksToEnabledRoute);
}

/**
 * With the aesthetic switcher on, every aesthetic's sections are rendered once,
 * merged in page order, each tagged with the aesthetics that show it; CSS from
 * AestheticStyles hides the rest. Without it, only the chosen aesthetic renders.
 */
function mergeSections(): { section: HomeSection; shownIn: AestheticName[] }[] {
  const merged: {
    key: string;
    section: HomeSection;
    shownIn: AestheticName[];
  }[] = [];
  for (const name of Object.keys(aesthetics) as AestheticName[]) {
    let cursor = -1;
    for (const section of sectionsFor(name)) {
      const key = JSON.stringify(section);
      const existing = merged.findIndex((item) => item.key === key);
      if (existing !== -1) {
        merged[existing].shownIn.push(name);
        cursor = existing;
      } else {
        merged.splice(cursor + 1, 0, { key, section, shownIn: [name] });
        cursor += 1;
      }
    }
  }
  return merged;
}

export function HomeSections() {
  if (!display.aestheticSwitcher) {
    return sectionsFor(aesthetic).map((section) => (
      <Section key={JSON.stringify(section)} section={section} />
    ));
  }

  return mergeSections().map(({ section, shownIn }) => (
    <Column
      key={JSON.stringify(section)}
      fillWidth
      data-aesthetic-only={shownIn.join(" ")}
    >
      <Section section={section} />
    </Column>
  ));
}
