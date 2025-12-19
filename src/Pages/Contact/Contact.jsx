import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import "./Contact.css";
import ContactForm from "../../components/ContactForm/ContactForm";

const Contact = () => {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/Contact"); // Redirects to the form component
  };

  return (
    <div className="container-six">
      <div className="container-six-a">
        <h1>Join our team.</h1>
        <p>
          <b>Realise your potential</b>
        </p>
        <button onClick={handleExploreClick}>Explore</button>
      </div>
      <div class="horizontal-line"></div>
      <div className="container-six-c">
        <p>www.AdvinGosys.com</p>
        <p>3400 Cottage Way, Ste G2 Sacramento California, 95825 US</p>
        <p>Email : contacts@advingosys.com</p>
      </div>
    </div>
  );
};
export default Contact;
