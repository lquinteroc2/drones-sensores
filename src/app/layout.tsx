import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FloraSentinel | Monitoreo agricola con drones y sensores",
  description:
    "MVP de plataforma para monitoreo inteligente en empresas floricultoras colombianas con drones, sensores y tableros digitales."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
