import productIphone from "@/assets/product-iphone.jpg";
import productSamsung from "@/assets/product-samsung.jpg";
import productXiaomi from "@/assets/product-xiaomi.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productEarbuds from "@/assets/product-earbuds.jpg";
import productHeadphones from "@/assets/product-headphones.jpg";
import productPowerbank from "@/assets/product-powerbank.jpg";
import productCase from "@/assets/product-case.jpg";

export type ProductCategory = "All" | "Smartphones" | "Audio & Wearables" | "Accessories";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, "All">;
  spec: string;
  price: string;
  image: string;
  alt: string;
}

export const CATEGORIES: ProductCategory[] = [
  "All",
  "Smartphones",
  "Audio & Wearables",
  "Accessories",
];

export const PRODUCTS: Product[] = [
  { id: "iphone-16-pro", name: "iPhone 16 Pro Max", brand: "Apple", category: "Smartphones", spec: "256GB · Natural Titanium", price: "$1,199", image: productIphone, alt: "iPhone 16 Pro Max in Natural Titanium" },
  { id: "galaxy-s25-ultra", name: "Galaxy S25 Ultra", brand: "Samsung", category: "Smartphones", spec: "512GB · Titanium Gray", price: "$1,299", image: productSamsung, alt: "Samsung Galaxy S25 Ultra in Titanium Gray with stylus" },
  { id: "xiaomi-15-ultra", name: "Xiaomi 15 Ultra", brand: "Xiaomi", category: "Smartphones", spec: "512GB · Obsidian Ceramic", price: "$1,049", image: productXiaomi, alt: "Xiaomi 15 Ultra smartphone in matte black" },
  { id: "watch-ultra-ti", name: "Watch Ultra Titanium", brand: "Wearables", category: "Audio & Wearables", spec: "49mm · Dual-Frequency GPS", price: "$799", image: productWatch, alt: "Brushed titanium smartwatch with dark sport band" },
  { id: "airbuds-pro", name: "Studio Pods Pro", brand: "Audio", category: "Audio & Wearables", spec: "Adaptive ANC · Spatial Audio", price: "$249", image: productEarbuds, alt: "Matte white wireless earbuds with open charging case" },
  { id: "studio-anc-over", name: "Acoustic Max ANC", brand: "Audio", category: "Audio & Wearables", spec: "Anodized Silver · 40h Battery", price: "$499", image: productHeadphones, alt: "Brushed silver over-ear wireless headphones" },
  { id: "mag-power-10k", name: "MagCharge 10K Aluminum", brand: "Power", category: "Accessories", spec: "Qi2 15W · Braided USB-C", price: "$89", image: productPowerbank, alt: "Aluminum magnetic wireless power bank and braided USB-C cable" },
  { id: "aramid-case", name: "Aramid Magnetic Case", brand: "Protection", category: "Accessories", spec: "Ultra-Thin · MagSafe Ring", price: "$65", image: productCase, alt: "Woven aramid fiber magnetic smartphone case" },
];