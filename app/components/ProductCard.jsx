import Link from "next/link"

export default function ProductCard({ product }) {
  return (
    <Link href={`/products/${product.id}`}
     className="product-card">
      <img className="product-image"
        src={product.image}
        alt={product.title} />

      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="product-price">${product.price}</p>
      </div>

    </Link>
  )
}
