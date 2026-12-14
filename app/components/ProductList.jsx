import ProductCard from "./ProductCard";

export default async function ProductList({search , category,sort}) {
  const res=await fetch("https://fakestoreapi.com/products");
  const products=await res.json();

  const filteredProducts=products.filter((product)=>{
    const matchesSearch= product.title
    .toLowerCase()
    .includes(search.toLowerCase());
  
    const matchesCategory=
    category==="all"|| 
    product.category===category;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts=[...filteredProducts].sort((a,b)=>{
    if (sort==="expensive")
      return b.price-a.price;

    if (sort==="cheap")
      return a.price-b.price;

    if (sort==="popular")
      return b.rating.count-a.rating.count;

    return 0;
  });

  return (
    <div className="product-list">
      {sortedProducts.map((product)=>(
        <ProductCard 
        key={product.id}
        product={product}
        />
      ))}
    </div>
  );
}

