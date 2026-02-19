import "./ProductCard.css";

function ProductCard({ name, price, image, inStock }) {
  return (
    <div className="card">
      <img src={image} alt={name} />

      <h2>{name}</h2>

      <p className="price">₹{price}</p>

      <span className={inStock ? "stock available" : "stock out"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>

      <button disabled={!inStock}>
        {inStock ? "Buy Now" : "Unavailable"}
      </button>
    </div>
  );
}

export default ProductCard;