import './Floatingbtn.css'
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
const Floatingbtn = () => {
  return (
    <div className="floating-buttons">
      <a href="tel:+9199373728" className="call-btn">
        <FaPhoneAlt />
      </a>
      <a
        href="https://wa.me/9199373728"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
      >
        <FaWhatsapp />
      </a>
    </div>
  )
}

export default Floatingbtn;
