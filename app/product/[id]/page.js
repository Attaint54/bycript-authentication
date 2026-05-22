"use client";

import { useEffect, useState } from "react";
import api from "../lib/api";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => {
      setProducts(res.data.products);
      setFiltered(res.data.products);
    });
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

      <div className="container">
        <div className="grid">
          {filtered.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}