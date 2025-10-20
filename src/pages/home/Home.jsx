import React from "react";
import img from "../../assets/images/avataaars.svg";

const Home = () => {
  return (
    <>
      <div
        className="home d-flex justify-content-center align-items-center text-white pt-5"
        style={{ minHeight: "calc(-112px + 100vh)" }}
      >
        <div className="text-center">
          <img alt="img" src={img} className="mb-4" />
          <div className="text-center py-4" style={{ color: "white" }}>
            <h2 className="text-uppercase mb-3 fs-1 fw-bolder">
              start Framework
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
            <p className="text-white">
              Graphic Artist - Web Designer - Illustrator
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
