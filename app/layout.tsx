import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import "./globals.css";
import { MenuFavoriteProvider } from "./_context/MenuFavoriteContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Doctor Appointment Booking",
  description:
    "Find a doctor by specialty or name, save favourites and book an appointment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MenuFavoriteProvider>
          <Header />
          {children}
          <Footer />
        </MenuFavoriteProvider>
      </body>
    </html>
  );
}
