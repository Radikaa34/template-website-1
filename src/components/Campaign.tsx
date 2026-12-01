import { base } from "@/lib/base";
export default function Campaign() {
  return (
    <section id="campaign" className="campaign-section">
        <div className="campaign-copy">
            <p className="section-label">THE VÉRA STATEMENT</p>
            <h2>
            NOT HERE<br />
            TO <span>BLEND IN.</span>
            </h2>
            <p>
            Your style. Your rules. Wear what feels like you.
            </p>
            <a href="#lookbook" className="campaign-link">
            FIND YOUR LOOK ↗
            </a>
        </div>

        <div className="campaign-image">
            <img src={`${base}/Campaign.jpeg`} alt="VÉRA fashion campaign" />
            <span>VÉRA — 2026</span>
        </div>
    </section>

  );
}