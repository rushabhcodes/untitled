/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        domains: ['img.icons8.com', 'icons8.com','github.com', "res.cloudinary.com"],
    },
    async headers() {
        return [
        {
            source: '/(.*)',
            headers: [
            {
                key: 'X-Frame-Options',
                value: 'DENY',
            },
            {
                key: 'X-Content-Type-Options',
                value: 'nosniff',
            },
            {
                key: 'X-XSS-Protection',
                value: '1; mode=block',
            },
            ],
        },
        ];
    },
};

export default nextConfig;
