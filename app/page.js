"use client";

import { useEffect, useState } from "react";
import api from "../lib/api";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await api.get("/products");
      setProducts(res.data.products);
      setFiltered(res.data.products);
    };

    fetchData();
  }, []);

  const handleSearch = (text) => {
    const result = products.filter((item) =>
      item.title.toLowerCase().includes(text.toLowerCase())
    );
    setFiltered(result);
  };

  return (
    <>
      <Navbar onSearch={handleSearch} />

      <main className="container">
        <h2 className="title">Fresh Recommendations</h2>

        <div className="grid">
          {filtered.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}