import cpMark from "@/assets/cp-mark.png.asset.json";
import shipPhoto from "@/assets/shipping-container-ship.png.asset.json";

export const projects = [
  {
    n: "01",
    to: "/work/celestial-paradise",
    title: "Celestial Paradise",
    category: "Entrepreneurship / Brand building",
    description:
      "A luxury-minimal streetwear brand built from concept through product development, manufacturing, marketing and launch.",
    year: "2025–2026",
    cta: "View project",
    image: cpMark.url,
    imageAlt: "Celestial Paradise brand mark",
  },
  {
    n: "02",
    to: "/work/nike-dcf",
    title: "Nike DCF Valuation",
    category: "Finance / Valuation",
    description:
      "An independent discounted cash flow analysis of Nike, using revenue and EBIT forecasts, FCFF, WACC, terminal value and scenario analysis to estimate intrinsic value.",
    year: "2026",
    cta: "View analysis",
    figure: "$43.55",
  },
  {
    n: "03",
    to: "/work/scarcity-marketing",
    title: "Scarcity Marketing in Luxury Streetwear",
     category: "Research / Consumer behaviour / Work in progress",
    description:
       "Work-in-progress research into how limited supply, controlled distribution and perceived exclusivity influence consumer demand in luxury streetwear.",
    year: "2026",
    cta: "Read research",
  },
  {
    n: "04",
    to: "/work/shipping-markets",
    title: "Shipping Markets",
    category: "Markets / Industry research",
    description:
      "An independent look into shipping markets, freight rates, shipbroking, futures and the relationship between physical and financial markets following experience on a futures desk.",
    year: "2026",
    cta: "Read article",
    image: shipPhoto.url,
    imageAlt: "Container ship underway at sea",
  },
] as const;

export const articles = [
  {
    to: "/work/scarcity-marketing",
     category: "Research — Work in progress",
    year: "2026",
    read: "Reading time TBC",
    title: "The Role of Scarcity Marketing in the Luxury Streetwear Market",
    description: "How limited supply, controlled distribution and perceived exclusivity influence demand.",
  },
  {
    to: "/work/nike-dcf",
    category: "Finance",
    year: "2026",
    read: "Reading time TBC",
    title: "Nike DCF Valuation",
    description: "Estimating intrinsic value through a five-year FCFF discounted cash flow model.",
  },
  {
    to: "/work/shipping-markets",
    category: "Markets",
    year: "2026",
    read: "Reading time TBC",
    title: "Understanding Shipping Markets",
    description: "The connection between physical commodities, freight and financial markets.",
  },
] as const;
