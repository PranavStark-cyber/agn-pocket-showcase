import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import heroSmartphone from "@/assets/hero-smartphone.png";
import heroSmartwatch from "@/assets/hero-smartwatch.png";
import heroEarbuds from "@/assets/hero-earbuds.png";
import lifestyleTech from "@/assets/lifestyle-tech.jpg";
import { CATEGORIES, PRODUCTS, type ProductCategory } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AGN Mobile Centre — Flagship Smartphones & Mobile Tech" },
      {
        name: "description",
        content:
          "Shop flagship smartphones, smartwatches, wireless audio, and mobile accessories curated by AGN Mobile Centre.",
      },
      { property: "og:title", content: "AGN Mobile Centre — Flagship Smartphones & Mobile Tech" },
      {
        property: "og:description",
        content:
          "Shop flagship smartphones, smartwatches, wireless audio, and mobile accessories curated by AGN Mobile Centre.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");

  const visibleProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-brand" aria-hidden="true" />
            AGN Mobile Centre
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#collection" className="transition-colors hover:text-foreground">Devices</a>
            <a href="#collection" onClick={() => setActiveCategory("Audio & Wearables")} className="transition-colors hover:text-foreground">Audio &amp; Wearables</a>
            <a href="#collection" onClick={() => setActiveCategory("Accessories")} className="transition-colors hover:text-foreground">Accessories</a>
            <a href="#lifestyle" className="transition-colors hover:text-foreground">Experience</a>
          </nav>
          <a
            href="#collection"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Explore Store
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Section with Floating Real Product Composition */}
        <section className="relative overflow-hidden border-b border-border/70">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-24">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand">
                AGN Mobile Centre · 2026 Flagship Lineup
              </p>
              <h1 className="mt-4 text-5xl leading-[1.04] font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Precision mobile tech, built for daily life.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Authentic flagship smartphones, titanium wearables, and studio-grade wireless audio—curated and ready for immediate pickup or delivery.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Browse Collection
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#lifestyle"
                  className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  In-Store Experience
                </a>
              </div>
            </div>

            <div className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center lg:col-span-6">
              <div className="hero-studio-glow absolute inset-4 rounded-full" aria-hidden="true" />

              {/* Floating Smartwatch — Top Right */}
              <img
                src={heroSmartwatch}
                alt="Titanium flagship smartwatch"
                width={1024}
                height={1024}
                className="hero-float-watch pointer-events-none absolute top-[6%] right-[2%] z-10 w-[40%] max-w-[210px] object-contain select-none"
              />

              {/* Focal Flagship Smartphone — Center */}
              <img
                src={heroSmartphone}
                alt="Flagship brushed titanium smartphone"
                width={1024}
                height={1024}
                className="hero-float-main pointer-events-none relative z-20 w-[68%] max-w-[360px] object-contain select-none"
              />

              {/* Floating Wireless Earbuds — Bottom Left */}
              <img
                src={heroEarbuds}
                alt="Graphite wireless noise-cancelling earbuds in open charging case"
                width={1024}
                height={1024}
                className="hero-float-earbuds pointer-events-none absolute bottom-[6%] left-[2%] z-30 w-[40%] max-w-[210px] object-contain select-none"
              />
            </div>
          </div>
        </section>

        {/* Product Showcase */}
        <section id="collection" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Collection</h2>
              <p className="mt-2 text-muted-foreground">
                Genuine flagship devices and accessories, photographed in studio detail.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter products by category">
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={
                      selected
                        ? "rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors"
                        : "rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    }
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card transition-shadow hover:shadow-md"
              >
                <div className="aspect-square w-full overflow-hidden bg-studio p-6">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
                      {product.brand}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{product.spec}</p>
                  </div>
                  <p className="mt-4 font-display text-lg font-bold text-foreground">
                    {product.price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Lifestyle Photography Section */}
        <section id="lifestyle" className="border-t border-border/70 bg-studio">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
            <div className="overflow-hidden rounded-3xl lg:col-span-7">
              <img
                src={lifestyleTech}
                alt="Person using a flagship titanium smartphone with wireless earbuds and smartwatch"
                loading="lazy"
                width={1440}
                height={816}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 lg:pl-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Connected hardware that moves with you.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                From unlocked flagship phones to seamless audio and fast-charging essentials, AGN Mobile Centre pairs authentic hardware with hands-on setup and local warranty support.
              </p>
              <a
                href="#collection"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                View All Devices
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-display font-semibold text-foreground">AGN Mobile Centre</p>
          <p>Sample catalog pricing shown for demonstration. © 2026 AGN Mobile Centre.</p>
        </div>
      </footer>
    </div>
  );
}
