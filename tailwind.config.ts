import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        altitude: {
          navy: "#0F2340",
          blue: "#1A5276",
          sky: "#2E86C1",
          green: "#1E8449",
          amber: "#D4AC0D",
          red: "#C0392B",
        },
      },
    },
  },
  plugins: [],
};

export default config;
