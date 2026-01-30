import "./globals.css";
import Navbar from "@/components/Navbar";
import Container from "@/components/Container";

export const metadata = {
  title: "FixLog — Maker Notebook",
  description: "I break it. I fix it. I document it.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="nav">
          <Container>
            <Navbar />
          </Container>
        </div>
        <Container>{children}</Container>
        <div className="footer">
          <Container>
            <div>© {new Date().getFullYear()} FixLog. Built with receipts & stubbornness.</div>
          </Container>
        </div>
      </body>
    </html>
  );
}
