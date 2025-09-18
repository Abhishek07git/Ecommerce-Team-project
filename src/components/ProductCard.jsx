import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="border rounded-lg shadow-sm hover:shadow-md transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-t-lg"
      />
      <div className="p-3">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-600">₹{product.price}</p>
        <Link
          to={`/product/${product.id}`}
          className="mt-2 inline-block bg-blue-600 text-white px-3 py-1 rounded"
        >
          View
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
    