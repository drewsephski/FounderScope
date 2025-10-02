/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['founderscope.fit'],
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
