"use client";

import {
    Palette,
    PenTool,
    Layers,
    Layout,
    Code2,
    Monitor,
    Smartphone,
    Sparkles,
    Workflow,
    Image,
    Component,
    Bot,
    CalendarDays,
    Clapperboard,
    Film,
    Lightbulb,
    Mic,
    MousePointer2,
    Package,
    PanelsTopLeft,
    Printer,
    Terminal,
    Computer,
} from "lucide-react";

import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card";

const skills = [
    {
        name: "UI/UX Design",
        icon: Layout,
        description:
            "Crafting intuitive user flows, wireframes, and interfaces focused on clarity, usability, and delight.",
    },
    {
        name: "Web Design",
        icon: Monitor,
        description:
            "Designing modern, editorial, and conversion-focused websites with strong typography and visual hierarchy.",
    },
    {
        name: "Brand Identity",
        icon: Sparkles,
        description:
            "Building cohesive visual identities, logos, color palettes, and brand guidelines that stand out.",
    },
    {
        name: "Graphic Design",
        icon: Palette,
        description:
            "Creating impactful visual assets, posters, social campaigns, and marketing collateral across mediums.",
    },
    {
        name: "Design Systems",
        icon: Layers,
        description:
            "Architecting scalable token systems, reusable UI libraries, and documentation that bridge design and code.",
    },
    {
        name: "Frontend Development",
        icon: Code2,
        description:
            "Translating pixel-perfect designs into fast, accessible, and maintainable production web applications.",
    },
    {
        name: "Creative Coding",
        icon: Terminal,
        description:
            "Experimenting with interactive visuals, micro-interactions, and expressive web experiences in code.",
    },
    {
        name: "React & Next.js",
        icon: Component,
        description:
            "Building modern full-stack web apps and component libraries with React, Next.js, and TypeScript.",
    },
    {
        name: "Tailwind CSS",
        icon: Code2,
        description:
            "Styling responsive, themeable interfaces rapidly with utility-first architecture and custom design tokens.",
    },
    {
        name: "Figma",
        icon: Computer,
        description:
            "End-to-end interface design, auto-layout component libraries, variables, and interactive prototypes in Figma.",
    },
    {
        name: "Video & Motion",
        icon: Film,
        description:
            "Producing product teasers, showcase reels, and kinetic visuals that bring stories and launches to life.",
    },
    {
        name: "Motion Graphics",
        icon: Clapperboard,
        description:
            "Designing animated graphics, logo reveals, and UI motion studies that elevate brand storytelling.",
    },
    {
        name: "AI Content",
        icon: Bot,
        description:
            "Leveraging generative AI workflows to create art-directed visuals, concepts, and rapid creative explorations.",
    },
    {
        name: "Digital Design",
        icon: Image,
        description:
            "Crafting digital-first graphics, campaign visuals, thumbnails, and product imagery for web and social.",
    },
    {
        name: "Product Packaging",
        icon: Package,
        description:
            "Designing tactile, shelf-ready packaging layouts and dielines that extend brand identity into physical goods.",
    },
    {
        name: "Print Design",
        icon: Printer,
        description:
            "Preparing print-ready brochures, stationery, editorial layouts, and promotional materials with precision.",
    },
    {
        name: "Event Design",
        icon: CalendarDays,
        description:
            "Designing cohesive event branding, stage backdrops, badges, and signage for conferences and launches.",
    },
    {
        name: "Podcast Design",
        icon: Mic,
        description:
            "Creating distinctive podcast cover art, episode templates, and visual kits for audio and video shows.",
    },
    {
        name: "Visual Design",
        icon: PenTool,
        description:
            "Refining layout, typography, color, and imagery to give digital products a polished and memorable look.",
    },
    {
        name: "Responsive Design",
        icon: Smartphone,
        description:
            "Ensuring seamless, fluid layouts and interactions across mobile, tablet, and desktop viewports.",
    },
    {
        name: "Landing Pages",
        icon: PanelsTopLeft,
        description:
            "Designing and building high-impact product and SaaS landing pages structured for clarity and conversion.",
    },
    {
        name: "Prototyping",
        icon: MousePointer2,
        description:
            "Creating interactive clickable and coded prototypes to validate ideas, flows, and micro-interactions early.",
    },
    {
        name: "Design Engineering",
        icon: Workflow,
        description:
            "Bridging design craft and frontend engineering to ship refined, accessible UI components and experiences.",
    },
    {
        name: "Creative Direction",
        icon: Lightbulb,
        description:
            "Guiding visual strategy, art direction, and cohesive storytelling across brand, product, and campaigns.",
    },
];

export function SkillsSection() {
    return (
        <section className="relative flex justify-center border-t-2 border-dotted">
            <div className="w-full max-w-6xl border-x-2 border-dotted">
                <h1 className="text-md text-center text-primary border-b-2 border-dotted p-4">
                    Skills & Expertise
                </h1>

                <div className="grid p-2 grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
                    {skills.map((skill) => {
                        const Icon = skill.icon;

                        return (
                            <HoverCard key={skill.name}>
                                <HoverCardTrigger
                                    delay={100}
                                    closeDelay={100}
                                    render={
                                        <button
                                            type="button"
                                            className="flex w-full cursor-pointer items-center gap-2.5 border px-4 py-3 text-left transition-colors hover:bg-muted/50"
                                        >
                                            <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />

                                            <span className="truncate text-sm font-medium">
                                                {skill.name}
                                            </span>
                                        </button>
                                    }
                                />

                                <HoverCardContent className="w-64">
                                    <div className="flex items-start gap-2.5">
                                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">
                                                {skill.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground leading-relaxed">
                                                {skill.description}
                                            </p>
                                        </div>
                                    </div>
                                </HoverCardContent>
                            </HoverCard>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}