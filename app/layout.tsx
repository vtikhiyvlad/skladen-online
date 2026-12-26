import type { Metadata } from "next";
import "./globals.css";
export const viewport = { width: "device-width", initialScale: 1, maximumScale: 5, viewportFit: "cover" };
export const metadata: Metadata = {
  title: "Складень — не складываем хлеб, складываем вкус",
  description: "Пекарня «Складень»: хлеб, выпечка и фирменные складни. Каталог и оформление предварительного заказа.",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="ru"><body>{children}</body></html>;
}