import type { NextConfig } from "next";
import path from "node:path";
import { config as loadEnv } from "dotenv";

loadEnv({ path: path.resolve(__dirname, "../../.env") });

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui", "@workspace/email"],

  allowedDevOrigins: ["192.168.1.9"],

  async redirects() {
    return [
      {
        // Short, branded link for cold emails → Google Calendar booking page
        source: "/book-a-meeting",
        destination:
          "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2Vq_L5apbbxw4lmlZzU2aLbVc9q2Lnwj4ZULrVxqUGuZ0hriZ0rMLaS5ePHNQq6lERt16608hC",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
