import Link from "next/link";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <main>

        {/* Hero */}
        <section className="hero">
          <div  className="hero-content">
            <h1>Discover Your Style</h1>
            <p>
              Find the latest fashion and trends for your everyday life.
            </p>

            <Link href="/products">
              <button className="hero-button">Shop Now</button>
            </Link>
          </div>

          <img className="hero-image"
            src="/pic/cloth.jpg"
            alt="Fashion"
          />
        </section>


        {/* Categories */}
        <section className="categories">
          <h2>Shop by Category</h2>

          <div className="category-list">
            <div className="category-item">Women</div>
            <div className="category-item">Men</div>
            <div className="category-item">Kids</div>
            <div className="category-item">Accessories</div>
          </div>
        </section>


        {/* Why Choose Us */}
        <section className="features">
          <h2>Why Shop With Us?</h2>

          <div className="feature-item">
            <p >High Quality</p>
            <p >Fast Delivery</p>
            <p >Easy Shopping</p>
            <p >Customer Support</p>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}





