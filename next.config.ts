import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  trailingSlash: true,
  devIndicators: false,
  async headers() {
    return [
      {
        source: '/ctf/challenges/8/',
        headers: [
          {
            key: 'X-Secret-Flag',
            value: 'gdgctf{path_tr4v3rsal_w1z4rd_8829}',
          },
        ],
      },
    ];
  },
};

export default nextConfig;