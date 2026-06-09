// Locked at publish time. Do not extend without coordinating with
// the FreeWebStore design system — the platform AI assumes vanilla
// Tailwind utilities.
export default {
  darkMode: "class",
  content: ["./index.html"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 24px 80px -24px rgba(201, 142, 109, 0.45)",
        glass: "0 20px 50px -20px rgba(30, 20, 15, 0.35)",
      },
    },
  },
  plugins: [],
};
