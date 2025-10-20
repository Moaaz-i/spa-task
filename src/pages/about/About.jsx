const About = () => {
  return (
    <>
      <div
        style={{ minHeight: "calc(-112px + 100vh)" }}
        className="about text-white p-5 d-flex justify-content-center align-items-center"
      >
        <div className="container">
          <div className="py-5">
            <h2 className="text-uppercase text-center mb-3 fs-1 fw-bolder">
              About Component
            </h2>
            <div className="d-flex align-items-center justify-content-center mb-3">
              <div
                className="line me-3 w-25"
                style={{ backgroundColor: "white" }}
              ></div>
              <i className="fa-solid fa-star"></i>
              <div
                className="line ms-3 w-25"
                style={{ backgroundColor: "white" }}
              ></div>
            </div>
            <div className="container">
              <div className="row text-left">
                <div className="col-md-6 ps-md-5">
                  <p>
                    {" "}
                    Freelancer is a free bootstrap theme created by Route. The
                    download includes the complete source files including HTML,
                    CSS, and JavaScript as well as optional SASS stylesheets for
                    easy customization.{" "}
                  </p>
                </div>
                <div className="col-md-6">
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
