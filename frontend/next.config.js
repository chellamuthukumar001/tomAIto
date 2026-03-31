/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        const prodApiUrl = process.env.NEXT_PUBLIC_API_URL || '/api/:path*';
        return [
            {
                source: '/api/:path*',
                destination: process.env.NODE_ENV === 'development'
                    ? 'http://localhost:8000/:path*'
                    : prodApiUrl,
            },
        ];
    },
};

module.exports = nextConfig;
