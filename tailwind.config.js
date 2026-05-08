/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0D0D0D",
        paper: "#F5F1EA",
        muted: "#B8B1A8",
        red: "#8B241E",
        gold: "#C8A46A",
        line: "#2A2A2A",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Playfair Display", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        ember: "0 24px 90px rgba(139, 36, 30, 0.28)",
        gold: "0 18px 70px rgba(200, 164, 106, 0.16)",
      },
      backgroundImage: {
        "radial-warm":
          "radial-gradient(circle at 70% 20%, rgba(200,164,106,.18), transparent 32%), radial-gradient(circle at 22% 82%, rgba(139,36,30,.22), transparent 34%)",
      },
    },
  },
  plugins: [],
};
