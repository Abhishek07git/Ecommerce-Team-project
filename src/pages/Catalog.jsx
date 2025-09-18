import { useState } from "react";
import products from "../assets/products.json";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";

function Catalog() {
  const [filters, setFilters] = useState({ type: [] });

  return (
    <div className="flex max-w-7xl mx-auto">
      <FilterSidebar filters={filters} setFilters={setFilters} />
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Catalog;
