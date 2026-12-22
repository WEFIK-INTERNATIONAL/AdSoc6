const PAGES = [
  "",
  "/about/adsoc",
  "/about/institute",
  "/about/department",
  "/cfp",
  "/conference/speakers",
  "/conference/committee",
  "/conference/dates",
  "/conference/guidelines",
  "/registration",
  "/venue",
  "/contact",
];

export default function sitemap() {
  return PAGES.map((page) => ({ url: `https://www.adsoc6.in${page}` }));
}
