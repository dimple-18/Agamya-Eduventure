"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  ChevronRight,
  Code2,
  FolderOpen,
  Monitor,
  Rocket,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";

import ProgramsCatalog from "./ProgramsCatalog";
import { groupedPrograms as defaultGroupedPrograms } from "./programs-data";
import type { ProgramGroup } from "@/lib/content/program-groups";
import { reveal } from "./reveal";
import { pageContainerClass, pageGutterClass } from "./section-layout";

type CoursesProps = {
  preview?: boolean;
  groups?: readonly ProgramGroup[];
};

const PREVIEW_PROGRAM_LIMIT = 4;

const programsPreviewIntro =
  "Support layers that connect learning with preparation, exposure, and confidence.";

function categoryChipLabel(title: string) {
  const shortLabels: Record<string, string> = {
    "Technical Modules": "Technical",
    "Projects & Certifications": "Projects & Certs",
    "Corporate & Advanced Courses": "Corporate",
  };
  return shortLabels[title] ?? title;
}

const programHighlights = [
  {
    label: "Curriculum built for real roles",
    icon: BookOpen,
    iconBg: "bg-[#e8f4f3]",
    iconColor: "text-[#1b6b66]",
  },
  {
    label: "Learning with personal guidance",
    icon: UserRound,
    iconBg: "bg-[#fdf0e4]",
    iconColor: "text-[#d97706]",
  },
  {
    label: "Hands-on builds and practice",
    icon: Briefcase,
    iconBg: "bg-[#e8f4f3]",
    iconColor: "text-[#1b6b66]",
  },
  {
    label: "Skills that support next steps",
    icon: TrendingUp,
    iconBg: "bg-[#fdf0e4]",
    iconColor: "text-[#d97706]",
  },
] as const;

const programStats = [
  {
    value: "Core Tracks",
    label: "Clear learning paths from fundamentals to practice",
    icon: Monitor,
    tone: "teal",
  },
  {
    value: "Hands-on",
    label: "Guided projects that build real confidence",
    icon: FolderOpen,
    tone: "orange",
  },
  {
    value: "Mentored",
    label: "Personal support when concepts get tough",
    icon: UserRound,
    tone: "teal",
  },
  {
    value: "Career Ready",
    label: "Skills that carry into interviews and work",
    icon: Rocket,
    tone: "orange",
  },
] as const;

const programCardOverlays: Record<
  string,
  { type: "tech" } | { type: "badge"; label: string; className: string } | { type: "icon" }
> = {
  "Web Development": { type: "tech" },
  "Python Programming": { type: "badge", label: "Python", className: "bg-[#fff4e8] text-[#3776ab]" },
  "Database & SQL": { type: "badge", label: "SQL", className: "bg-[#e8f1ff] text-[#1d4ed8]" },
  "Internship Program": { type: "icon" },
};

const techOverlay = [
  { label: "HTML", className: "bg-[#fff0e8] text-[#e44d26]" },
  { label: "CSS", className: "bg-[#e8f1ff] text-[#264de4]" },
  { label: "JS", className: "bg-[#fff8df] text-[#c9a227]" },
  { label: "React", className: "bg-[#e8f7fb] text-[#149eca]" },
] as const;

function ProgramsPreview({ groups }: { groups: readonly ProgramGroup[] }) {
  const programCategories = groups.map((group) => {
    const iconByTitle: Record<string, typeof Monitor> = {
      "Core Programs": Monitor,
      "Technical Modules": Code2,
      "Career Support": Briefcase,
      "Projects & Certifications": Award,
      "Corporate & Advanced Courses": Building2,
    };

    return {
      title: group.title,
      description: group.description,
      icon: iconByTitle[group.title] ?? Monitor,
    };
  });

  const [activeCategory, setActiveCategory] = useState(programCategories[0]?.title ?? "Core Programs");

  const activeGroup = useMemo(
    () => programCategories.find((category) => category.title === activeCategory),
    [activeCategory, programCategories],
  );

  const activePrograms = useMemo(() => {
    const group = groups.find((item) => item.title === activeCategory);
    return group?.items.slice(0, PREVIEW_PROGRAM_LIMIT) ?? [];
  }, [activeCategory, groups]);

  return (
    <section id="programs" className={`bg-[#fdfbf7] pb-14 pt-10 sm:pb-20 sm:pt-14 ${pageGutterClass}`}>
      <div className={pageContainerClass}>
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.35fr)] lg:items-start lg:gap-12">
          <div className="max-w-[420px]" {...reveal()}>
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.22em] text-[#1b4d3e]">
              <span className="h-2 w-2 rounded-full bg-[#f39c12]" />
              Programs
            </p>

            <h2 className="mt-4 text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#1b4d3e] sm:mt-5 sm:text-[48px] sm:leading-[1.08] lg:text-[56px]">
              Programs arranged{" "}
              <br className="sm:hidden" />
              with more clarity{" "}
              <br className="sm:hidden" />
              and less friction.
            </h2>

            <p className="mt-4 text-base leading-[1.7] text-[#5f6f82] lg:hidden">
              {programsPreviewIntro}
            </p>

            <p className="mt-4 hidden text-[15px] leading-[1.75] text-[#5f6f82] lg:mt-6 lg:block">
              {activeGroup?.description ??
                "The same structured categories from the full Programs page are shown here in a concise preview."}
            </p>

            <div className="mt-6 hidden rounded-[18px] border border-[#ebe5db] bg-white p-2 shadow-[0_4px_18px_rgba(0,0,0,0.04)] sm:mt-8 lg:block">
              <p className="px-4 pt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6b7c8f]">
                Explore Categories
              </p>
              <ul className="mt-2 space-y-1 pb-2">
                {programCategories.map((category) => {
                  const Icon = category.icon;
                  const isActive = activeCategory === category.title;

                  return (
                    <li key={category.title}>
                      <button
                        type="button"
                        onClick={() => setActiveCategory(category.title)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors ${
                          isActive ? "bg-[#f3f5f4]" : "hover:bg-[#faf9f6]"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                              isActive
                                ? "bg-[#e8f4f3] text-[#1b4d3e]"
                                : "bg-[#f6f3ee] text-[#5f6f82]"
                            }`}
                          >
                            <Icon className="h-4 w-4" strokeWidth={2.1} />
                          </span>
                          <span
                            className={`text-[15px] font-semibold sm:text-[14px] ${
                              isActive ? "text-[#1b4d3e]" : "text-[#3f4f61]"
                            }`}
                          >
                            {category.title}
                          </span>
                        </span>
                        {isActive ? (
                          <ChevronRight className="h-4 w-4 shrink-0 text-[#1b4d3e]" strokeWidth={2.25} />
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <Link
              href="/programs"
              className="mt-5 hidden w-full items-center justify-center gap-2 rounded-xl bg-[#1b4d3e] px-7 py-3.5 text-[14px] font-semibold !text-white transition-colors hover:bg-[#164032] cta-pulse lg:inline-flex"
            >
              Open Full Programs Page
              <ArrowRight className="h-4 w-4 text-white" strokeWidth={2.25} />
            </Link>
          </div>

          <div className="min-w-0">
            <div className="mb-6 lg:hidden">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6b7c8f]">
                Explore Categories
              </p>
              <div
                className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                role="tablist"
                aria-label="Program categories"
              >
                {programCategories.map((category) => {
                  const isActive = activeCategory === category.title;
                  return (
                    <button
                      key={category.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category.title)}
                      className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                        isActive
                          ? "bg-[#1b4d3e] text-white shadow-sm"
                          : "border border-[#e8e2d8] bg-white text-[#3f4f61]"
                      }`}
                    >
                      {categoryChipLabel(category.title)}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 border-t border-[#ebe5db]" aria-hidden />
            </div>

            <div className="mb-5 hidden gap-3 sm:grid sm:grid-cols-2 xl:grid-cols-4">
              {programHighlights.map((highlight, index) => {
                const Icon = highlight.icon;

                return (
                  <div
                    key={highlight.label}
                    className="flex items-center gap-3 rounded-[14px] border border-[#ebe5db] bg-white px-4 py-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
                    {...reveal(index)}
                  >
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${highlight.iconBg} ${highlight.iconColor}`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.1} />
                    </span>
                    <p className="text-[12px] font-semibold leading-snug text-[#1b4d3e]">
                      {highlight.label}
                    </p>
                  </div>
                );
              })}
            </div>

            <div key={activeCategory} className="grid gap-5 md:grid-cols-2">
              {activePrograms.length === 0 ? (
                <p className="col-span-full rounded-[20px] border border-dashed border-[#d6dde5] bg-white px-6 py-10 text-center text-[14px] text-[#5f6f82]">
                  No programs are listed in this category yet. Open the full Programs page to
                  explore all tracks.
                </p>
              ) : null}

              {activePrograms.map((program, index) => {
                const overlay = programCardOverlays[program.title];
                const imageSrc = program.image;

                return (
                  <article
                    key={`${activeCategory}-${program.title}`}
                    className="motion-card overflow-hidden rounded-[20px] border border-[#ebe5db] bg-white shadow-[0_8px_28px_rgba(15,23,42,0.07)]"
                    {...reveal(index)}
                  >
                    <div className="relative h-[190px] sm:h-[205px]">
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={program.title}
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 280px, (min-width: 768px) 50vw, 100vw"
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a28]/35 via-transparent to-transparent" />

                      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1b4d3e] shadow-sm sm:text-[10px]">
                        {program.meta.toUpperCase()}
                      </span>

                      <div className="absolute bottom-3 right-3 flex flex-wrap justify-end gap-1.5">
                        {overlay?.type === "tech"
                          ? techOverlay.map((tech) => (
                              <span
                                key={tech.label}
                                className={`inline-flex h-7 min-w-7 items-center justify-center rounded-md px-1.5 text-[9px] font-bold shadow-sm ${tech.className}`}
                              >
                                {tech.label}
                              </span>
                            ))
                          : null}
                        {overlay?.type === "badge" ? (
                          <span
                            className={`inline-flex h-8 items-center justify-center rounded-lg px-2.5 text-[11px] font-bold shadow-sm ${overlay.className}`}
                          >
                            {overlay.label}
                          </span>
                        ) : null}
                        {overlay?.type === "icon" ? (
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#1b6b66] shadow-sm">
                            <Briefcase className="h-4 w-4" strokeWidth={2.1} />
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-4">
                      <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#1b4d3e]">
                        {program.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] sm:text-[14px] sm:leading-[1.65] text-[#5f6f82] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
                        {program.description}
                      </p>
                      <div className="mt-4 flex justify-end">
                        <Link
                          href="/programs"
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#e5e9ef] bg-[#f7f9fb] px-4 py-2 text-[14px] font-semibold sm:min-h-0 sm:text-[13px] text-[#1b6b66] transition-colors hover:bg-[#eef6f5]"
                        >
                          More Details
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.25} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <Link
              href="/programs"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1b4d3e] px-7 py-3.5 text-[14px] font-semibold !text-white transition-colors hover:bg-[#164032] cta-pulse lg:hidden"
            >
              Open Full Programs Page
              <ArrowRight className="h-4 w-4 text-white" strokeWidth={2.25} />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 xl:grid-cols-4">
          {programStats.map((stat, index) => {
            const Icon = stat.icon;
            const isTeal = stat.tone === "teal";

            return (
              <div
                key={stat.value}
                {...reveal(index)}
                className="group relative overflow-hidden rounded-[22px] border border-[#ebe5db] bg-white px-4 py-5 shadow-[0_6px_20px_rgba(15,23,42,0.04)] sm:px-5 sm:py-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(15,23,42,0.08)]"
              >
                <div
                  className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-70 blur-2xl transition group-hover:opacity-100 ${
                    isTeal ? "bg-[#d7ebe8]" : "bg-[#f8e4d0]"
                  }`}
                />
                <span
                  className={`relative inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                    isTeal
                      ? "bg-[#e8f4f3] text-[#1b6b66]"
                      : "bg-[#fdf0e4] text-[#d97706]"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2.1} />
                </span>
                <p
                  className={`relative mt-4 text-[18px] font-bold leading-tight sm:mt-5 sm:text-[22px] tracking-[-0.02em] ${
                    isTeal ? "text-[#1b4d3e]" : "text-[#b86a1f]"
                  }`}
                >
                  {stat.value}
                </p>
                <div
                  className={`relative mt-3 h-[3px] w-10 rounded-full ${
                    isTeal ? "bg-[#1b6b66]" : "bg-[#e8942f]"
                  }`}
                />
                <p className="relative mt-3 text-[14px] leading-snug text-[#5f6f82] sm:text-[13px] sm:leading-relaxed">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Courses({ preview = false, groups = defaultGroupedPrograms }: CoursesProps) {
  if (preview) {
    return <ProgramsPreview groups={groups} />;
  }

  return (
    <section id="programs">
      <ProgramsCatalog groups={groups} />
    </section>
  );
}
