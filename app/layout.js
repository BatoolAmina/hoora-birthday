import "./globals.css";
import { Cormorant_Garamond, Jost, Amiri, Pinyon_Script } from "next/font/google";
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "700"], style: ["normal", "italic"], variable: "--f-display", display: "swap" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--f-script", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "700"], style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400"], variable: "--f-sans", display: "swap" });
const ar = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--f-ar", display: "swap" });
const url = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description = "A cinematic birthday celebration made for Hoora Abbas Naqvi.";
export const metadata = {
    metadataBase: new URL(url), title: "Happy Birthday, Hoora Abbas Naqvi", description,
    openGraph: { title: "Happy Birthday, Hoora Abbas Naqvi", description, type: "website", siteName: "Happy Birthday, Hoora Abbas Naqvi" },
    twitter: { card: "summary_large_image", title: "Happy Birthday, Hoora Abbas Naqvi", description }
};
export const viewport = { themeColor: "#0b0806" };
export default function RootLayout({ children }) { return (<html lang="en" style={{ backgroundColor: "#0b0806" }}><body className={`${serif.variable} ${sans.variable} ${ar.variable} ${display.variable} ${script.variable}`}>{children}</body></html>) }
