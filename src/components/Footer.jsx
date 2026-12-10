import { Container, Row, Col } from "react-bootstrap";
import { FaInstagram, FaWhatsapp, FaTelegram, FaPhone } from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="contact">
      <Container>
        <h2 className="footer-cta">
          بیایید یک چیز <span className="outline">ماندگار</span> بسازیم<span className="dot" style={{ color: "var(--accent)" }}>.</span>
        </h2>

        <Row className="footer-grid g-5">
          <Col xs={12} md={5} className="sochal">
            <h6> ثبت سفارش و تماس :</h6>
            <p>
              <FaPhone className="ms-2" style={{ color: "var(--accent)" }} />
              <a href="tel:+989120000000" className="phone-link">۰۹۱۲۰۰۰۰۰۰۰</a>
            </p>
          </Col>
          <Col xs={12} md={7} className="sochal">
            <h6>ما را دنبال کنید  :</h6>
            <div className="socials">
              <a className="social" href="https://instagram.com/your_id" target="_blank" rel="noreferrer" aria-label="اینستاگرام"><FaInstagram /></a>
              <a className="social" href="https://wa.me/989120000000" target="_blank" rel="noreferrer" aria-label="واتساپ"><FaWhatsapp /></a>
              <a className="social" href="https://t.me/your_id" target="_blank" rel="noreferrer" aria-label="تلگرام"><FaTelegram /></a>
            </div>
          </Col>
        </Row>

        <div className="footer-bottom">
          <span>© ۱۴۰۵ تمامی حقوق محفوظ است</span>
          <span>طراحی شده با ♥</span>
        </div>
      </Container>
    </footer>
  );
}