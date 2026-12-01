import { base } from "@/lib/base";
export default function About() {
  return (
    
    <section id="about" className="about-section">
        <div className="about-top">
            <p className="section-label">A LITTLE ABOUT VÉRA — 001</p>

            <div className="about-heading">
            <h2>
                WEAR YOUR
                <br />
                <span>OWN STORY.</span>
            </h2>

            <p className="about-side-note">
                NOT JUST CLOTHES.
                <br />
                A LITTLE MORE YOU.
            </p>
            </div>
        </div>

        <div className="about-editorial">
            <div className="about-image-wrap">
            <img
                src={`${base}/ab.jpeg`}
                alt="VÉRA fashion editorial"
                className="about-image"
            />

            <div className="about-stamp">
                <span>MADE FOR</span>
                <strong>YOUR<br />OWN<br />WAY</strong>
                <span>VÉRA — 2026</span>
            </div>

            <p className="about-image-caption">
                THE INDIVIDUAL
            </p>
            </div>

            <div className="about-story">
            <p className="about-number">01 / OUR PHILOSOPHY</p>

            <p className="about-big-quote">
                Style isn't about fitting in.
                It's about <span>showing up</span>
                as yourself.
            </p>

            <p className="about-description">
                We believe the best outfit is the one that feels
                like you. VÉRA is created for the bold, the curious,
                and everyone finding their own way through fashion.
            </p>

            <a href="#collection" className="about-link">
                FIND YOUR PIECE <span>↗</span>
            </a>
            </div>
        </div>
    </section>

  );
}