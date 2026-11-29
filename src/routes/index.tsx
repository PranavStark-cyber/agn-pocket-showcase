import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Box, ChevronLeft, ChevronRight, Headphones, Home, LayoutGrid, ShieldCheck, Smartphone, Sparkles, X, Zap, Radio } from "lucide-react";
import heroSmartphone from "@/assets/hero-smartphone.png";
import heroSmartwatch from "@/assets/hero-smartwatch.png";
import heroEarbuds from "@/assets/hero-earbuds.png";
import lifestyleTech from "@/assets/lifestyle-tech.jpg";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CATEGORIES, PRODUCTS, type Product, type ProductCategory } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "AGN Mobile Centre — Your Next Everyday Upgrade" },
    { name: "description", content: "Explore AGN Mobile Centre's curated smartphones, wireless audio, wearables, and everyday mobile essentials." },
    { property: "og:title", content: "AGN Mobile Centre — Your Next Everyday Upgrade" },
    { property: "og:description", content: "Discover standout mobile technology, from flagship smartphones to wireless audio and wearables." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: HomePage,
});

const highlights = [
  { icon: Box, title: "STANDOUT DESIGN", text: "Considered materials. Beautiful details. A better everyday." },
  { icon: Zap, title: "FLAGSHIP PERFORMANCE", text: "Power for everything from your first call to your last frame." },
  { icon: Radio, title: "SEAMLESS CONNECTION", text: "Your phone, your sound, your world. In perfect sync." },
  { icon: ShieldCheck, title: "SMARTER ESSENTIALS", text: "Thoughtfully chosen accessories for the tech you love." },
];

function HomePage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [offset, setOffset] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const filtered = activeCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
  const picks = [...filtered.slice(offset), ...filtered.slice(0, offset)].slice(0, 4);
  const chooseCategory = (category: ProductCategory) => { setActiveCategory(category); setOffset(0); };
  const move = (direction: number) => setOffset(current => (current + direction + filtered.length) % filtered.length);

  return (
    <div className="storefront min-h-screen bg-background text-foreground">
      <header className="store-header">
        <a href="#top" className="store-logo" aria-label="AGN Mobile Centre home"><span className="brand-symbol" aria-hidden="true"><Sparkles /></span><span>AGN<span className="brand-subtitle">MOBILE CENTRE</span></span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-xs font-medium md:flex">
          <a href="#collection" onClick={() => chooseCategory("All")}>Products</a>
          <a href="#collection" onClick={() => chooseCategory("Smartphones")}>Smartphones</a>
          <a href="#experience">Experience</a>
          <a href="#essentials">Our Essentials</a>
        </nav>
        <Button asChild variant="outline" className="rounded-full border-border bg-card/60 px-4 text-xs"><a href="#collection">Shop Now <span className="mini-arrow"><ArrowUpRight /></span></a></Button>
      </header>

      <aside className="side-rail" aria-label="Quick navigation">
        <Button asChild size="icon" className="rounded-full" title="Home"><a href="#top" aria-label="Home"><Home /></a></Button>
        <Button asChild size="icon" variant="ghost" title="All products"><a href="#collection" aria-label="All products" onClick={() => chooseCategory("All")}><LayoutGrid /></a></Button>
        <Button asChild size="icon" variant="ghost" title="Smartphones"><a href="#collection" aria-label="Smartphones" onClick={() => chooseCategory("Smartphones")}><Smartphone /></a></Button>
        <Button asChild size="icon" variant="ghost" title="Audio and wearables"><a href="#collection" aria-label="Audio and wearables" onClick={() => chooseCategory("Audio & Wearables")}><Headphones /></a></Button>
        <Button asChild size="icon" variant="ghost" title="Accessories"><a href="#collection" aria-label="Accessories" onClick={() => chooseCategory("Accessories")}><Box /></a></Button>
      </aside>

      <main id="top">
        <section className="store-hero">
          <div className="hero-color-field" aria-hidden="true" />
          <div className="hero-copy">
            <p className="hero-eyebrow"><Zap className="size-4" fill="currentColor" /> YOUR NEXT EVERYDAY UPGRADE</p>
            <h1>TECH THAT<br /><span>EMPOWERS</span><br />EVERY DAY.</h1>
            <p className="hero-description">Smart. Sleek. Seamless.<br />Discover mobile technology<br />made to move with you.</p>
            <Button asChild className="lime-cta"><a href="#collection">EXPLORE DEVICES <span className="cta-arrow"><ArrowRight /></span></a></Button>
            <p className="hero-signature">Curated by AGN Mobile Centre</p>
          </div>
          <div className="hero-products" aria-label="Featured smartphone, smartwatch and wireless earbuds">
            <img src={heroSmartphone} alt="Titanium flagship smartphone, front and back" className="hero-phone" width={1024} height={1024} />
            <img src={heroSmartwatch} alt="Titanium smartwatch with black sport band" className="hero-watch" width={1024} height={1024} />
            <img src={heroEarbuds} alt="Wireless earbuds in their open charging case" className="hero-buds" width={1024} height={1024} />
            <span className="product-caption">EXCEPTIONAL TECH. EVERYDAY POSSIBILITIES.</span>
          </div>
        </section>

        <section id="essentials" className="feature-band content-width">
          <p className="section-eyebrow">BUILT FOR YOUR EVERYDAY</p>
          <div className="feature-grid">{highlights.map(({ icon: Icon, title, text }) => <div className="feature-item" key={title}><Icon className="size-7 text-lime" strokeWidth={1.5} /><h2>{title}</h2><p>{text}</p></div>)}</div>
        </section>

        <section id="collection" className="collection content-width">
          <div className="collection-heading"><p className="section-eyebrow text-brand">THE AGN EDIT</p><div className="category-filters" aria-label="Product categories">{CATEGORIES.map(category => <Button key={category} variant="ghost" size="sm" onClick={() => chooseCategory(category)} aria-pressed={activeCategory === category} className={activeCategory === category ? "filter-active" : "text-muted-foreground"}>{category}</Button>)}</div></div>
          <div className="picks-layout">
            <div className="picks-intro"><h2>EXPLORE OUR<br />TOP PICKS</h2><span className="short-rule" /><p>A little extraordinary.<br />For every day.</p><div className="carousel-controls"><Button variant="outline" size="icon" onClick={() => move(-1)} disabled={filtered.length <= 4} className="rounded-full bg-card" aria-label="Previous products"><ChevronLeft /></Button><Button size="icon" onClick={() => move(1)} disabled={filtered.length <= 4} className="rounded-full" aria-label="Next products"><ChevronRight /></Button></div></div>
            <div className="product-grid">{picks.map(product => <article className="product-tile group" key={product.id}>
              <a href="#collection" onClick={event => { event.preventDefault(); setSelectedProduct(product); }} aria-label={`View ${product.name}`} className="product-photo"><img src={product.image} alt={product.alt} width={1024} height={1024} loading="lazy" className="transition-transform duration-500 group-hover:scale-105" /></a>
              <div className="product-info"><div><h3>{product.name}</h3><p>{product.price}</p></div><Button size="icon" onClick={() => setSelectedProduct(product)} className="product-arrow" aria-label={`View details for ${product.name}`}><ArrowRight /></Button></div>
            </article>)}</div>
          </div>
        </section>

        <section className="brand-band content-width" aria-label="Our collection"><div><Smartphone /><p><strong>Flagship</strong><span>Smartphones</span></p></div><div><Headphones /><p><strong>Immersive</strong><span>Wireless audio</span></p></div><div><Radio /><p><strong>Connected</strong><span>Everyday wearables</span></p></div><div><Zap /><p><strong>Essential</strong><span>Mobile accessories</span></p></div></section>

        <section id="experience" className="experience-band"><div className="experience-inner"><img src={lifestyleTech} alt="Enjoying a smartphone, earbuds and smartwatch in everyday life" width={1440} height={816} loading="lazy" /><div className="experience-copy"><span className="quote-mark" aria-hidden="true">“</span><h2>More than devices.<br />A better connection<br />to your everyday.</h2><p>THE AGN MOBILE CENTRE EXPERIENCE</p></div><div className="experience-cta"><p className="section-eyebrow">FIND YOUR NEXT<br />FAVOURITE.</p><p>Great sound. Standout devices.<br />Your everyday, upgraded.</p><Button asChild className="lime-cta"><a href="#collection">EXPLORE THE COLLECTION <span className="cta-arrow"><ArrowRight /></span></a></Button></div></div></section>
      </main>
      <footer className="store-footer content-width"><p>© 2026 AGN Mobile Centre</p><p>Demo collection · Sample pricing</p><a href="#top">Back to top <ArrowUpRight className="inline size-3" /></a></footer>
      <Dialog open={selectedProduct !== null} onOpenChange={open => { if (!open) setSelectedProduct(null); }}><DialogContent className="sm:max-w-lg">{selectedProduct && <><img src={selectedProduct.image} alt={selectedProduct.alt} className="mx-auto aspect-square w-64 object-contain" /><DialogTitle>{selectedProduct.name}</DialogTitle><DialogDescription>{selectedProduct.brand} · {selectedProduct.spec}</DialogDescription><p className="text-xl font-semibold">{selectedProduct.price}</p><p className="text-xs text-muted-foreground">Sample catalog pricing for demonstration.</p></>}</DialogContent></Dialog>
    </div>
  );
}
