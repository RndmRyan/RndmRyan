import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Mono, Host_Grotesk } from "next/font/google";
import "./site.css";

const display = Host_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-host" });
const mono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-atkinson-mono" });

export const metadata: Metadata = {
  title: { default: "Rayyan Zia, data engineer and analyst", template: "%s, Rayyan Zia" },
  description:
    "Rayyan Zia builds data warehouses, pipelines and BI, and runs product A/B tests as a freelance data analyst.",
  openGraph: {
    title: "Rayyan Zia, data engineer and analyst",
    description: "Data warehouses, pipelines, BI and product A/B testing.",
    type: "profile",
  },
};

export const viewport: Viewport = { themeColor: "#151413", colorScheme: "dark" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <div className="shapes" aria-hidden="true">
          <span className="shape ring s1" />
          <span className="shape square s2" />
          <span className="shape tri s3" />
          <span className="shape ring s4" />
          <span className="shape bar s5" />
          <span className="shape square s6" />
          <span className="shape tri s7" />
        </div>
        {children}
      </body>
    </html>
  );
}
