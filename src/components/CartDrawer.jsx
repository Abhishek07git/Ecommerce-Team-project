function CartDrawer({ cartItems, onClose }) {
  return (
    <div className="fixed right-0 top-0 w-80 h-full bg-white shadow-lg p-4 z-50">
      <button className="mb-4 text-red-500" onClick={onClose}>
        Close
      </button>
      <h2 className="font-bold text-xl mb-4">Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id} className="mb-3 border-b pb-2">
            <p>{item.name}</p>
            <p>₹{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CartDrawer;
