"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import Campaign from "@/components/Campaign";
import Categories from "@/components/Categories";
import Lookbook from "@/components/Lookbook";
import About from "@/components/About"
import Footer from "@/components/Footer"
import Reveal from "@/components/Reveal";
import { useState } from "react";

export default function Home() {
  const [bag, setBag] = useState<string[]>([]);
  const addToBag = (product: string) => {
    setBag((current) => [...current, product]);
  };
  return (
    <>
      <Navbar bagCount={bag.length} />
      <Reveal />
      <main>
          <Hero/>
      
          <Collection addToBag={addToBag} />

         <Categories/>

        <Campaign/>

        <Lookbook/>

        <About/>

        <Footer/>
      </main>
    </>
  );
}
