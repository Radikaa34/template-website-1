import { base } from "@/lib/base";
export default function Footer() {
  return (
    <footer className="vera-footer">
        <div className="footer-top">
            <p>THANK YOU FOR BEING HERE.</p>
            <a href="#home" className="footer-back-top">
            BACK TO TOP ↑
            </a>
        </div>

        <a href="#home" className="footer-logo">
            VÉRA<span>®</span>
        </a>

        <div className="footer-bottom">
            <span>© 2026 VÉRA STUDIO</span>
            <span>INDIVIDUALITY IN EVERY THREAD.</span>
            <div className="footer-socials">
            <a href="#about">ABOUT</a>
            <a href="#collection">SHOP</a>
            <a href="#lookbook">LOOKBOOK</a>
            </div>
        </div>
    </footer>
  );
}