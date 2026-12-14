"use client"

import {useSearchParams} from "next/navigation"
import Link from "next/link";

export default function productFilters() {
    const searchParams=useSearchParams();

    const search=searchParams.get("search") || "";
    const category=searchParams.get("category") || "all";
    const sort= searchParams.get("sort") ||"all"

    const createUrl=(newCategory,newSort)=>{
        const params=new URLSearchParams();

        if(search){
            params.set("search",search)
        }
        if(newCategory!=="all"){
            params.set("category",newCategory)
        }
        if(newSort!=="all"){
            params.set("sort",newSort)
        }

        const query=params.toString();

        return query ? `/products?${query}` : "/products"
    }
  return (
    <>
        <div className="sort-bar">
            <Link href={createUrl(category, "all")}>
          All
        </Link>
          <Link href={createUrl(category, "expensive")}>
          🏆 Best
          </Link>
          <Link href={createUrl(category, "cheap")}>
          💰 Budget
          </Link>
          <Link href={createUrl(category, "popular")}>
          ⭐ Best Sellers
          </Link>
        </div>
        <div className="filter-bar">
          <Link href={createUrl("all", sort)}>
            All
          </Link>
          <Link href={createUrl("men's clothing", sort)}>
            Men's Clothing
          </Link>
          <Link href={createUrl("women's clothing", sort)}>
            Women's Clothing
          </Link>
          <Link href={createUrl("jewelery", sort)}>
            Jewelry
          </Link>
          <Link href={createUrl("electronics", sort)}>
            Electronics
          </Link>
        </div>

    </>
  )
}
