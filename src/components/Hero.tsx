import OrbitWords from "./Orbit";
import Image from "next/image";
import { base } from "@/lib/base";
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-label">NEW COLLECTION — 2026</p>

        <h1>
          DRESS
          <br />
          YOUR
          <br />
          <span>OWN WAY.</span>
        </h1>

        <p className="hero-description">
          Fashion that speaks before you do.
        </p>

        <a href="#collection" className="hero-button">
          EXPLORE COLLECTION ↗
        </a>
      </div>

      <div className="hero-visual" style={{ isolation: "isolate" }}>
        <Image
          src={`${base}/vera.png`}
          alt="VÉRA fashion campaign"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 45vw"
          className="hero-photo"
        />
        <OrbitWords />

      </div>

      <div className="hero-scroll">
        <span>SCROLL TO DISCOVER</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}