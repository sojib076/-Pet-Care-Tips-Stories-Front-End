import type { Metadata } from "next";

import NavBar from "./components/page/shared/Navbar";
import Footer from "./components/page/shared/Footer";

export const metadata: Metadata = {
  title: "PsTips — Pet Care Tips & Stories",
  description: "Pet social media platform for sharing care tips and stories.",
};

export default function CommonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
