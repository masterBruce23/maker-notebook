import Link from "next/link";

export default function Navbar() {
  return (
    <div className="navInner">
      <Link href="/" className="brand" aria-label="FixLog Home">
        <span className="brandDot" />
        <span>FixLog</span>
      </Link>

      <div className="navLinks">
        <Link href="/logs">Build Logs</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/tools">Tools</Link>
        <Link href="/lessons">Lessons</Link>
        <Link href="/failures">Failures</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </div>
  );
}
