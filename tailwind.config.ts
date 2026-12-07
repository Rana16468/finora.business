import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  // Ant Design ships its own reset, so Tailwind's preflight is disabled to avoid conflicts.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        ink: "#0C2B24",
        pine: "#0E6B4F",
        mint: "#E7F4EE",
        saffron: "#F2B134",
        paper: "#F7FAF8",
      },
    },
  },
  plugins: [],
};
export default config;
