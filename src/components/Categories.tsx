import { base } from "@/lib/base";
export default function Collection() {
  return (
    <section id="categories" className="categories-section">
        <div className="categories-header">
            <p className="section-label">EXPLORE YOUR STYLE</p>
            <h2>
            FIND YOUR
            <br />
            <span>STATEMENT.</span>
            </h2>
        </div>

        <div className="categories-grid">
            <a href="#collection" className="category-card category-tall">
            <img src={`${base}/womenwear.jpeg`} alt="Women's fashion" />
            <div className="category-overlay">
                <span>01 / THE EVERYDAY EDIT</span>
                <h3>WOMENSWEAR</h3>
                <p>EXPLORE ↗</p>
            </div>
            </a>

            <a href="#collection" className="category-card category-short">
            <img src={`${base}/denim.jpeg`} alt="Denim collection" />
            <div className="category-overlay">
                <span>02 / MADE TO MOVE</span>
                <h3>DENIM</h3>
                <p>EXPLORE ↗</p>
            </div>
            </a>

            <a href="#collection" className="category-card category-short">
            <img src={`${base}/dresses.jpeg`} alt="Dress collection" />
            <div className="category-overlay">
                <span>03 / YOUR MOMENT</span>
                <h3>DRESSES</h3>
                <p>EXPLORE ↗</p>
            </div>
            </a>

            <a href="#collection" className="category-card category-tall">
            <img src={`${base}/accessories.jpeg`} alt="Fashion accessories" />
            <div className="category-overlay">
                <span>04 / THE FINAL TOUCH</span>
                <h3>ACCESSORIES</h3>
                <p>EXPLORE ↗</p>
            </div>
            </a>
        </div>
    </section>
  );
}
