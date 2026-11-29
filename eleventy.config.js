module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/.htaccess");

  // Absolute URL helper for canonicals, Open Graph and schema
  eleventyConfig.addFilter("absUrl", (path, base) => new URL(path, base).href);
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  // "A, B, C and D" from every town in areas.json
  eleventyConfig.addFilter("townList", (areas) => {
    const names = areas.counties.flatMap((c) => c.towns.map((t) => t.name));
    return names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names.at(-1) : names.join("");
  });
  eleventyConfig.addFilter("withTag", (list, tag) => list.filter((p) => p.tags.includes(tag)));

  // {% confirm "what to ask" %}: a visible placeholder for any fact Josh hasn't confirmed.
  // Every placeholder is listed at the end of each build so none slip into production unnoticed.
  const pending = new Map();
  eleventyConfig.on("eleventy.before", () => pending.clear());
  eleventyConfig.addShortcode("confirm", function (text) {
    const where = this.page.url;
    if (!pending.has(where)) pending.set(where, new Set());
    pending.get(where).add(text);
    return `<mark class="confirm">[CONFIRM WITH JOSH: ${text}]</mark>`;
  });
  eleventyConfig.on("eleventy.after", () => {
    if (!pending.size) return;
    console.log("\n[confirm] Placeholders waiting on Josh:");
    for (const [url, items] of pending) for (const t of items) console.log(`  ${url}  ${t}`);
    console.log("");
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
