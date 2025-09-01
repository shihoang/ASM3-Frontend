export default function Footer() {
  return (
    <footer className="footer-boutique mt-5 pt-5 pb-4">
      <div className="container">
        <div className="row gy-4">
          <div className="col-12 col-md-4">
            <h6>Customer Services</h6>
            <ul className="list-unstyled mb-0">
              <li>
                <a href="#">Help &amp; Contact Us</a>
              </li>
              <li>
                <a href="#">Returns &amp; Refunds</a>
              </li>
              <li>
                <a href="#">Online Stores</a>
              </li>
              <li>
                <a href="#">Terms &amp; Conditions</a>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h6>Company</h6>
            <ul className="list-unstyled mb-0">
              <li>
                <a href="#">What We Do</a>
              </li>
              <li>
                <a href="#">Available Services</a>
              </li>
              <li>
                <a href="#">Latest Posts</a>
              </li>
              <li>
                <a href="#">FAQs</a>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h6>Social Media</h6>
            <ul className="list-unstyled mb-0">
              <li>
                <a href="#">Twitter</a>
              </li>
              <li>
                <a href="#">Instagram</a>
              </li>
              <li>
                <a href="#">Facebook</a>
              </li>
              <li>
                <a href="#">Pinterest</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center small mt-4" style={{ opacity: 0.75 }}>
          © {new Date().getFullYear()} Boutique. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
