
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QEvent | Your Events, Your Experience",
  description: "Join QEvent and discover amazing events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html lang="en">

      <body>{children}</body>

    </html>

  );

}
