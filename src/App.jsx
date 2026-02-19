import ProductCard from "./components/ProductCard";

function PropsDemo() {

  const products = [
  {
    name: "Noise Smartwatch",
    price: 2999,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
    inStock: false
  },
  {
    name: "Sony Headphones",
    price: 8999,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90",
    inStock: true
  },
  {
    name: "Apple AirPods",
    price: 12999,
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434",
    inStock: true
  },
  {
    name: "Samsung Galaxy Tab",
    price: 18999,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    inStock: true
  }
];

  return (
    <>
      <h1 style={{textAlign:"center"}}>Featured Products</h1>

      <div className="container">
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </>
  );
}

export default PropsDemo;