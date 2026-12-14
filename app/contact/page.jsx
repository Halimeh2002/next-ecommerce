
export default function page() {
  return (
    <main className="contact-page">
      <section className="contact-content">
        <h1>Contact Us</h1>

        <p>
          Have a question or need help with your order? We’re here to help.
          Feel free to get in touch with us.
        </p>

        <div className="contact-info">
          <div>
            <h3>Email</h3>
            <p>support@mystore.com</p>
          </div>

          <div>
            <h3>Phone</h3>
            <p>+1 234 567 890</p>
          </div>

          <div>
            <h3>Address</h3>
            <p>123 Main Street, New York, USA</p>
          </div>

          <div>
            <h3>Business Hours</h3>
            <p>Monday – Friday, 9:00 AM – 6:00 PM</p>
          </div>
        </div>

        <div className="contact-message">
          <h2>We’d Love to Hear From You</h2>
          <p>
            Whether you have a question about our products, your order, or
            anything else, our team is ready to assist you.
          </p>
        </div>
      </section>
    </main>
  );
}