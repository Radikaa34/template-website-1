import { base } from "@/lib/base";
type NavbarProps = {
  bagCount: number;
};
export default function Navbar({ bagCount }: NavbarProps) {
  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        VÉRA<span>®</span>
      </a>

      <div className="navbar-links">
        <a href="#collection">Collection</a>
        <a href="#categories">Categories</a>
        <a href="#campaign">Campaign</a>
        <a href="#lookbook">Lookbook</a>
        <a href="#about">About</a>
      </div>

      <a href="#collection" className="navbar-bag">
        Bag <span>{bagCount}</span>
      </a>
    </nav>
  );
}
