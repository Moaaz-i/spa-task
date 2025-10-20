import React from "react";

const Footer = () => {
  const socialIcons = [
    { icon: "fab fa-facebook-f", name: "Facebook" },
    { icon: "fab fa-twitter", name: "Twitter" },
    { icon: "fab fa-linkedin-in", name: "LinkedIn" },
    { icon: "fab fa-dribbble", name: "Dribbble" },
  ];

  return (
    <>
      <footer className="text-white py-5">
        <div className="container">
          <div className="row">
            {/* Location */}
            <div className="col-md-4 mb-4 text-center">
              <h5 className="text-uppercase fw-bold mb-4">LOCATION</h5>
              <p className="mb-0">2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            {/* Around the Web */}
            <div className="col-md-4 mb-4 text-center">
              <h5 className="text-uppercase fw-bold mb-4">AROUND THE WEB</h5>
              <div className="d-flex justify-content-center gap-3">
                {socialIcons.map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="social-link text-white border border-white rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = "white";
                      e.target.style.color = "#2c3e50";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = "transparent";
                      e.target.style.color = "white";
                    }}
                  >
                    <i className={`${social.icon} fa-lg`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* About Freelancer */}
            <div className="col-md-4 mb-4 text-center">
              <h5 className="text-uppercase fw-bold mb-4">ABOUT FREELANCER</h5>
              <p className="mb-0">
                Freelance is a free to use, MIT licensed Bootstrap theme created
                by
                <a href="#" className="text-primary text-decoration-none">
                  {" "}
                  Route
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright */}
      <div className="copyright py-4 text-center text-white">
        <div className="container">
          <small>Copyright © Your Website 2021</small>
        </div>
      </div>
    </>
  );
};

export default Footer;
