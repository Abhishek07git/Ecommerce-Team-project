import { useParams } from "react-router-dom";
import products from "../assets/products.json";

function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 flex flex-col md:flex-row gap-8">
      <img
        src={product.image}
        alt={product.name}
        className="w-full md:w-1/2 rounded-lg shadow"
      />
      <div>
        <h2 className="text-3xl font-bold">{product.name}</h2>
        <p className="text-gray-700 mt-2">₹{product.price}</p>
        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductPage;
