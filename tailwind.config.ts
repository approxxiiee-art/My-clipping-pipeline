import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EEF1EC",
        ink: "#16201B",
        moss: "#3E5A4B",
        signal: "#F2C230",
      },
    },
  },
  plugins: [],
};
export default config;
