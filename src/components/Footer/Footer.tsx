import { Link } from "react-router-dom";
import "./Footer.scss";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link to="/" className="footer-brand">
          MINI SHOP
        </Link>
        <p className="footer-text">
          © {year} Mini Product Dashboard · Built with React + TypeScript
        </p>
      </div>
    </footer>
  );
};

export default Footer;
