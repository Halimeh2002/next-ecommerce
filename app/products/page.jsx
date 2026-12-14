
import ProductList from "../components/ProductList";
import ProductFilters from "../components/ProductFilters";

export default async function page({searchParams}) {
  const params=await searchParams;

  const search=params.search || "";
  const category=params.category || "all";
  const sort= params.sort ||"all"

  return (
    <main className="main">
        <h1>Our Products</h1>

        <ProductFilters />
        <ProductList 
        search={search} 
        category={category} 
        sort={sort}/>
    </main>
  )
}
