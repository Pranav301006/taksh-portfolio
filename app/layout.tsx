import './globals.css';
import type { ReactNode } from "react";

export const metadata = {
  title: 'Taksh Sood – AI Developer & UI/UX Designer',
  description: 'Portfolio of Taksh Sood – BTech AI Student, React Developer, UI/UX Designer from Bhopal.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
