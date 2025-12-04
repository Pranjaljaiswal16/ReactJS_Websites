import "./Footer.css";
import logoTwo from "../../../public/logo2.png";

const Footer = () => {
  return (
    <section className="f-wrapper">
      <div className="paddings innerWidth flexCenter f-container">
        {/* Left Side */}
        <div className="flexColStart f-left">
          <img src={logoTwo} width={120} />

          <span className="secondaryText">
            Our vision is to make all People <br />
            the best place to live for them.
          </span>
        </div>
        {/* Right Side */}

        <div className="f-right flexColStart">
          <span className="primaryText">Information</span>
          <span className="secondaryText">145, New York,FL 4571, USA</span>

          <div className="flexCenter f-menu">
            <span>Property</span>
            <span>Services</span>
            <span>Product</span>
            <span>About Us</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
