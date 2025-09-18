import ProductCard from "../components/ProductCard";
import products from "../assets/products.json";

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <section className="mb-8">
        <div className="bg-blue-600 text-white text-center py-16 rounded-lg">
          <h1 className="text-4xl font-bold">Discover Our New Collection</h1>
          <p className="mt-2">Trendy Eyewear at Best Prices</p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Trending Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
