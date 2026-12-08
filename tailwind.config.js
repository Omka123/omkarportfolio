module.exports = {
  content: ["./app/**/*.{js,jsx}", "./data/**/*.js"],
  theme: {
    extend: {
      colors: { ink: "#14213D", paper: "#F2F4F7", signal: "#F5B700", line: "#C9D0DA", mute: "#55627A" },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
    },
  },
  plugins: [],
};
