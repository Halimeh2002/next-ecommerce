import Link from "next/link"
import ProductSearch from "./productSearch"

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/pic/Vector.png" alt="logo-store" />
        <span >My Store</span>
      </div>
      <ProductSearch />
        <ul className="nav-links">
            <li>
              <Link href="/products">Products</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
        </ul>
    </nav>
  )
}
