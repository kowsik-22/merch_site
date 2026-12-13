export type Product = {
  id: string;
  slug: string; // used in /product/[slug] route
  name: string;
  priceInRupees: number;
  badge: string;
  image: string; // main card image (home page)
  imageWidth: number;
  imageHeight: number;
  rotateDeg: number; // tilted-card look on the home page
  detailImage: string; // large image on product detail page
  thumbnails: string[]; // small gallery images on product detail page
  sizes: string[];
  defaultSize: string;
  color: string;
  enabled: boolean; // set to false to hide a product from the whole site
};

// Images live in /public/products (see IMAGES.md for the exact filenames).
const allProducts: Product[] = [
  {
    id: "core-tee",
    enabled: true,
    slug: "graphique-cosmic-t-shirt",
    name: "GRAPHIQUE CORE TEE",
    priceInRupees: 599,
    badge: "LIMITED",
    image:
      "/products/core-tee-front.png",
    imageWidth: 211,
    imageHeight: 318,
    rotateDeg: -13,
    detailImage:
      "/products/core-tee-front.png",
    thumbnails: [
      "/products/core-tee-front.png",
      "/products/core-tee-back.png",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    defaultSize: "M",
    color: "COSMIC BLUE",
  },
  {
    id: "hoodie",
    enabled: false,
    slug: "cosmic-orbit-hoodie",
    name: "GRAPHIQUE COSMIC HOODIE",
    priceInRupees: 1999,
    badge: "BEST SELLER",
    image:
      "/products/hoodie-card.png",
    imageWidth: 202,
    imageHeight: 336,
    rotateDeg: -4,
    detailImage:
      "/products/hoodie-detail.png",
    thumbnails: [
      "/products/hoodie-detail.png",
      "/products/hoodie-thumb-2.png",
      "/products/hoodie-thumb-3.png",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    defaultSize: "M",
    color: "COSMIC BLUE",
  },
  {
    id: "stickers",
    enabled: false,
    slug: "graphique-stickers",
    name: "GRAPHIQUE STICKERS",
    priceInRupees: 199,
    badge: "NEW DESIGNS",
    image:
      "/products/stickers.png",
    imageWidth: 157,
    imageHeight: 261,
    rotateDeg: 8,
    detailImage:
      "/products/stickers.png",
    thumbnails: [
      "/products/stickers.png",
    ],
    sizes: ["ONE SIZE"],
    defaultSize: "ONE SIZE",
    color: "COSMIC BLUE",
  },
  {
    id: "cap",
    enabled: false,
    slug: "graphique-cosmic-cap",
    name: "GRAPHIQUE COSMIC CAP",
    priceInRupees: 200,
    badge: "NEW",
    image:
      "/products/cap.png",
    imageWidth: 121,
    imageHeight: 121,
    rotateDeg: -4,
    detailImage:
      "/products/cap.png",
    thumbnails: [
      "/products/cap.png",
    ],
    sizes: ["ONE SIZE"],
    defaultSize: "ONE SIZE",
    color: "COSMIC BLUE",
  },
  {
    id: "tote-bag",
    enabled: false,
    slug: "graphique-tote-bags",
    name: "GRAPHIQUE TOTE BAGS",
    priceInRupees: 599,
    badge: "NEW DESIGNS",
    image:
      "/products/tote-bag.png",
    imageWidth: 121,
    imageHeight: 236,
    rotateDeg: -4,
    detailImage:
      "/products/tote-bag.png",
    thumbnails: [
      "/products/tote-bag.png",
    ],
    sizes: ["ONE SIZE"],
    defaultSize: "ONE SIZE",
    color: "COSMIC BLUE",
  },
];

// Only enabled products appear anywhere on the site (home grid, product
// pages, hero image). Flip `enabled` above when you add a new product.
export const products: Product[] = allProducts.filter((p) => p.enabled);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}