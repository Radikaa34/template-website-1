import Image from "next/image";
import { base } from "@/lib/base";
export default function Lookbook() {
  return (
    <section id="lookbook" className="lookbook-section">
        <div className="lookbook-heading">
            <p className="section-label">THE VÉRA VISUAL DIARY</p>
            <h2>STYLE IN<br /><span>FRAME.</span></h2>
            <p>Different moods. One unmistakable attitude.</p>
        </div>

        <div className="lookbook-grid">
            <div className="lookbook-photo lookbook-photo-one">
            <img src={`${base}cas.jpeg`} alt="VÉRA editorial look one" />
            <span>01 — AFTER HOURS</span>
            </div>

            <div className="lookbook-photo lookbook-photo-two">
            <img src={`${base}street.jpeg`} alt="VÉRA editorial look two" />
            <span>02 — THE CITY EDIT</span>
            </div>

            <div className="lookbook-photo lookbook-photo-three">
            <img src={`${base}/softcontrast.jpeg`} alt="VÉRA editorial look three" />
            <span>03 — SOFT CONTRAST</span>
            </div>

            <div className="lookbook-note">
            <span>VÉRA / 2026</span>
            <p>Wear the mood.<br />Own the moment.</p>
            <a href="#collection">EXPLORE THE COLLECTION ↗</a>
            </div>
        </div>
    </section>
  );
}