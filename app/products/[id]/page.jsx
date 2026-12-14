
export default async function page({ params }) {
    const { id } = await params;

    const res  = await fetch(`https://fakestoreapi.com/products/${id}`)
    const product = await res.json();

    return (
        <main className="main">
            <div className="product-details">
                <img
                    className="product-details-image"
                    src={product.image}
                    alt={product.title}
                />

                <div className="product-details-info">
                    <h1>{product.title}</h1>

                    <p className="product-price">
                        ${product.price}
                    </p>

                    <p>{product.description}</p>

                    <p>
                        <strong>Category:</strong> {product.category}
                    </p>

                    <p>
                        <strong>Rating:</strong> {product.rating.rate} ⭐
                    </p>

                    <p>
                        <strong>Reviews:</strong> {product.rating.count}
                    </p>

                    <button className="add-btn">
                        Add to Cart
                    </button>
                </div>
            </div>
        </main>
    )
}
