import type { NextConfig } from 'next';

const csApiUrl = process.env.NEXT_PUBLIC_CS_API;

if (!csApiUrl) {
    throw new Error('NEXT_PUBLIC_CS_API is not set');
}

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [new URL(`${csApiUrl}/uploads/**`)],
    },
    async redirects() {
        return [
            {
                source: '/',
                destination: '/uk',
                permanent: true,
            },
        ];
    },
    webpack: (config) => {
        config.module.rules.push({
            test: /\.svg/,
            use: [
                {
                    loader: '@svgr/webpack',
                    options: {
                        icon: true,
                        titleProp: true,
                    },
                },
            ],
        });

        return config;
    },
    experimental: {
        serverActions: {
            bodySizeLimit: '10mb',
        },
    },
};

export default nextConfig;
