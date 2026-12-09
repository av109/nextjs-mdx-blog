export const site = {
  name: "Field Notes",
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
    .origin,
  handle: "@editor",
  description: "A small notebook of examples, experiments, and reading notes.",
  social: { profile: "https://x.com/", source: "https://github.com/" },
  feedAuthor: { name: "The editor", email: "editor@example.com" },
  footerText: "Field Notes",
  aboutPhoto: "/images/about.png",
  aboutLines: [
    "Independent notebook",
    "Writing and small experiments",
    "Selected reading notes",
  ],
};
