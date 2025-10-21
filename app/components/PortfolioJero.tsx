"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useRef } from "react";
import fotoJero from "../../public/foto_jero.jpg";

type Tech = { label: string; iconUrl: string };

export default function PortfolioJero() {
    const profile = {
        name: "Jerónimo Molina",
        role: "Frontend Developer (React + TS)",
        about:
            "Desarrollo interfaces accesibles, responsive y con foco en rendimiento y DX. Me encantan los design systems y los tests.",
        avatarUrl: "/foto_jero.jpg",
    } as const;

    const techs: Tech[] = [
        { label: "React", iconUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
        { label: "TypeScript", iconUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" },
        { label: "Vite", iconUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg" },
        { label: "Jest", iconUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/jest/jest-plain.svg" },
        { label: "MUI", iconUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/materialui/materialui-original.svg" },
        { label: "SCSS", iconUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/sass/sass-original.svg" },
        { label: "Node.js", iconUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" },
        { label: "Webpack", iconUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/webpack/webpack-original.svg" },
    ];

    return (
        <section className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-2xl p-6 md:p-10 shadow-xl bg-white/70 dark:bg-neutral-900/70 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800">
                {/* Foto */}
                <div className="flex md:justify-start justify-center">
                    <Image
                        src={fotoJero}
                        alt="Jerónimo Molina"
                        width={224}
                        height={224}
                        priority
                        className="h-48 w-48 md:h-56 md:w-56 rounded-full object-cover ring-4 ring-primary/25 shadow-md"
                    />
                </div>

                {/* Texto */}
                <div className="text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                        {profile.name}
                    </h1>
                    <p className="mt-2 text-lg font-medium text-primary">
                        {profile.role}
                    </p>
                    <p className="mt-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                        {profile.about}
                    </p>

                    <div className="mt-6 flex gap-3 justify-center md:justify-start">
                        <a
                            href="#proyectos"
                            className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold border border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600"
                        >
                            Ver proyectos
                        </a>
                        <a
                            href="#contacto"
                            className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                        >
                            Contacto
                        </a>
                    </div>
                </div>
            </div>

            <TechMarquee techs={techs} />
        </section>
    );
}

function TechMarquee({ techs }: { techs: Tech[] }) {
    // duplicado para loop continuo
    const list = useMemo(() => [...techs, ...techs], [techs]);
    const trackRef = useRef<HTMLDivElement | null>(null);

    // Fija altura mínima según iconos (evita saltos de layout)
    useEffect(() => {
        if (!trackRef.current) return;
        const imgs = Array.from(trackRef.current.querySelectorAll("img")) as HTMLImageElement[];
        const maxH = Math.max(...imgs.map((i) => i.clientHeight || 0));
        if (Number.isFinite(maxH)) {
            trackRef.current.style.minHeight = `${maxH + 12}px`;
        }
    }, []);

    return (
        <div className="mt-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 backdrop-blur-sm shadow-md overflow-hidden">
            <div className="relative">
                {/* Fades laterales */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white/80 dark:from-neutral-900/80 to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white/80 dark:from-neutral-900/80 to-transparent" />

                <div
                    ref={trackRef}
                    className="flex gap-6 whitespace-nowrap marquee marquee-paused"
                >
                    {list.map((t, i) => (
                        <div
                            key={`${t.label}-${i}`}
                            className="flex items-center gap-3 px-4 py-3 select-none"
                            title={t.label}
                        >
                            <img
                                src={t.iconUrl}
                                alt={t.label}
                                className="h-7 w-7 object-contain"
                                loading="lazy"
                            />
                            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                {t.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
