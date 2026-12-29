import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://azain.netlify.app"),
  title: "Azain Akil — Designer & Developer",
  description: "Independent UAE-based designer and developer. Explore interactive business tools, digital products and independent website concepts.",
  alternates: { canonical: "/" },
  openGraph:{title:"Azain Akil — Designer & Developer",description:"Thoughtful design. Working interfaces. Explore interactive business tools and website concepts.",type:"website",url:"https://azain.netlify.app",images:[{url:"/social-preview.png",width:1200,height:630,alt:"Azain Akil — Thoughtful design. Working interfaces."}]},
  twitter:{card:"summary_large_image",title:"Azain Akil — Designer & Developer",description:"Interactive business tools and independent website concepts.",images:["/social-preview.png"]}
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
