function Checkout() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          className="border p-2 w-full rounded"
        />
        <input
          type="text"
          placeholder="Address"
          className="border p-2 w-full rounded"
        />
        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;
