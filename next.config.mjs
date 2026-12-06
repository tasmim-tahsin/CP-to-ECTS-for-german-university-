/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old static-site URLs keep working
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/degree.html", destination: "/degree", permanent: true },
      { source: "/course.html", destination: "/course", permanent: true },
    ];
  },
};
export default nextConfig;
