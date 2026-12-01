"use client";
import { useState } from "react";
import { base } from "@/lib/base";
type CollectionProps = {
  addToBag: (product: string) => void;
};
export default function Collection({ addToBag }: CollectionProps) {
  const [addedProduct, setAddedProduct] = useState<string | null>(null);
  return (
    <section id="collection" className="collection-section">
        <div className="collection-header">
            <div>
            <p className="collection-label">CURATED FOR YOU — 2026</p>
            <h2>
                THE NEW
                <br />
                <span>COLLECTION.</span>
            </h2>
            </div>

            <p className="collection-description">
            Pieces that move with you.
            <br />
            Designed to make a statement.
            </p>
        </div>

        <div className="collection-grid">
            <article className="product-card">
            <div className="product-image">
                <img src="blazer.jpeg" alt="Relaxed tailored blazer" />
                <span className="product-number">01</span>
            </div>
            <div className="product-info">
                <h3>THE POWER BLAZER</h3>
                <p>₹3,499</p>
                <button className={`add-to-bag ${addedProduct === "VÉRA TOP" ? "added" : "" }`}
                onClick={() => {
                addToBag("VÉRA TOP");
                setAddedProduct("product-1");
                }}
                >
                {addedProduct === "product-1" ? "ADDED TO BAG ✓" : "ADD TO BAG +"}
                </button>
            </div>
            </article>

            <article className="product-card">
            <div className="product-image">
                <img src={`${base}/black_dress.jpeg`} alt="Minimal black dress" />
                <span className="product-number">02</span>
            </div>
            <div className="product-info">
                <h3>AFTER HOURS</h3>
                <p>₹2,899</p>
                <button className={`add-to-bag ${addedProduct === "VÉRA TOP" ? "added" : "" }`}
                onClick={() => {
                addToBag("VÉRA TOP");
                setAddedProduct("product-2");
                }}
                >
                {addedProduct === "product-2" ? "ADDED TO BAG ✓" : "ADD TO BAG +"}
                </button>
            </div>
            </article>

            <article className="product-card">
            <div className="product-image">
                <img src={`${base}/casual.jpeg`} alt="Modern casual outfit" />
                <span className="product-number">03</span>
                
            </div>
            <div className="product-info">
                <h3>OFF-DUTY DENIM</h3>
                <p>₹2,499</p>
                <button className={`add-to-bag ${addedProduct === "VÉRA TOP" ? "added" : "" }`}
                onClick={() => {
                addToBag("VÉRA TOP");
                setAddedProduct("product-3");
                }}
                >
                {addedProduct === "product-3" ? "ADDED TO BAG ✓" : "ADD TO BAG +"}
                </button>
            </div>
            </article>

            <article className="product-card">
            <div className="product-image">
                <img src={`${base}/soft.jpeg`} alt="Elegant neutral outfit" />
                <span className="product-number">04</span>
            </div>
            <div className="product-info">
                <h3>SOFT STRUCTURE</h3>
                <p>₹3,199</p>
                <button className={`add-to-bag ${addedProduct === "VÉRA TOP" ? "added" : "" }`}
                onClick={() => {
                addToBag("VÉRA TOP");
                setAddedProduct("product-4");
                }}
                >
                {addedProduct === "product-4" ? "ADDED TO BAG ✓" : "ADD TO BAG +"}
                </button>
            </div>
            </article>
        </div>

        <a href="#categories" className="collection-link">
            VIEW ALL PIECES ↗
        </a>
    </section>
  );
}