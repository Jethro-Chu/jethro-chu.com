import { Inter, Newsreader } from "next/font/google";
import "./newgrad.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--ng-font-serif",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--ng-font-sans",
});

export default function NewgradLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${newsreader.variable} ${inter.variable}`}>
      {children}
    </div>
  );
}
