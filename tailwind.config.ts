import type { Config } from "tailwindcss";

// Media dark mode and hover-capable devices are Tailwind 4 defaults.
const config: Config = {
  darkMode: "media",
  future: { hoverOnlyWhenSupported: true },
};

export default config;
