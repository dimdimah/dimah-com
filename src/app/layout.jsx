import { Toaster } from "sonner";
import { Inter, Pangolin } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Display face tulis-tangan (cityrt.com pakai Pangolin untuk judul & label)
const pangolin = Pangolin({
  variable: "--font-pangolin",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Dimah Luthfi A.R — Informatics & IT Support",
  description: "Portfolio & Technical Profile of Dimah Luthfi A.R",
  icons: {
    icon: "/icon-dimah.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${pangolin.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
