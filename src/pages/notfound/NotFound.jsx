const NotFound = () => {
  return (
    <div className="notfound text-center d-flex justify-content-center align-items-center" style={{ minHeight: "calc(100vh - 112px)" }}>
      <div>
        <h2 className="text-uppercase mb-3 fs-1 fw-bolder">Page Not Found</h2>
        <div className="d-flex align-items-center justify-content-center mb-3">
          <div
            className="line me-3 w-25"
            style={{ backgroundColor: "black" }}
          ></div>
          <i className="fa-solid fa-star"></i>
          <div
            className="line ms-3 w-25"
            style={{ backgroundColor: "black" }}
          ></div>
        </div>
        <p className="fs-5">
          Sorry, the page you are looking for doesn't exist.
        </p>
        <a href="/" className="btn btn-primary mt-3">
          Go Back Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
