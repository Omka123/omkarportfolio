/** @type {import('next').NextConfig} */
module.exports = {
  // Keep production builds from replacing a running dev server's chunks.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};
