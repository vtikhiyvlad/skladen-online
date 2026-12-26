import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Складень — пекарня", description: "Свежая выпечка и вкусные поводы встретиться." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ru"><body>{children}</body></html>; }