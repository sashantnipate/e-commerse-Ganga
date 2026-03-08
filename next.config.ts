import { withPayload } from "@payloadcms/next/withPayload";
import { withPayload } from "@payloadcms/next/withPayload";
import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  reactCompiler: true,
};

export default withPayload(withPayload(withPayload(nextConfig)));
