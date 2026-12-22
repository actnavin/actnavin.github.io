const pluginRss = require("@11ty/eleventy-plugin-rss").default;

module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(pluginRss);

  // Static passthrough — favicons, images, root-level SEO/ops files.
  const passthroughFiles = [
    "src/favicon.ico",
    "src/favicon.svg",
    "src/favicon-16.png",
    "src/favicon-32.png",
    "src/apple-touch-icon.png",
    "src/icon-192.png",
    "src/icon-512.png",
    "src/og-image.png",
    "src/navin-kumar.jpg",
    "src/site.webmanifest",
    "src/CNAME",
    "src/submit-indexnow.sh",
    "src/submit-indexnow-batch.sh",
  ];
  passthroughFiles.forEach((f) => eleventyConfig.addPassthroughCopy(f));
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy("src/*.txt"); // robots.txt, llms.txt, IndexNow key file

  eleventyConfig.addFilter("dateToISO", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("humanDate", (d) =>
    new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
  );
  eleventyConfig.addFilter("monthYear", (isoMonth) => {
    if (!isoMonth) return "Present";
    const [y, m] = isoMonth.split("-");
    const d = new Date(Number(y), Number(m) - 1);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  });

  // Blog post table of contents: both filters derive the same id from the
  // same heading text, so they always agree without a separate HTML pass.
  const slugify = (text) =>
    text
      .replace(/<[^>]+>/g, "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  eleventyConfig.addFilter("toc", (html) => {
    if (!html) return [];
    return [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gs)].map((m) => {
      const text = m[1].replace(/<[^>]+>/g, "").trim();
      return { text, slug: slugify(text) };
    });
  });

  eleventyConfig.addFilter("addHeadingIds", (html) => {
    if (!html) return html;
    return html.replace(/<(h2|h3)([^>]*)>(.*?)<\/\1>/gs, (full, tag, attrs, inner) => {
      if (/\sid=/.test(attrs)) return full;
      const text = inner.replace(/<[^>]+>/g, "").trim();
      return `<${tag}${attrs} id="${slugify(text)}">${inner}</${tag}>`;
    });
  });

  eleventyConfig.addCollection("blog", (api) =>
    api.getFilteredByGlob("src/blog/*.md").sort((a, b) => b.date - a.date)
  );
  eleventyConfig.addCollection("work", (api) =>
    api.getFilteredByGlob("src/work/*.md")
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["njk", "md", "11ty.js"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
