const Contact = () => {
  return (
    <div className="contact pt-5">
      <div className="text-center">
        <h2 className="text-uppercase mb-3 fs-1 fw-bolder">contact section</h2>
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
      </div>
      <div className="container w-50 d-flex justify-content-center align-items-center p-5">
        <div className="d-flex flex-column gap-3 w-100">
          <div className="">
            <label htmlFor="userName">userName :</label>
            <input
              type="text"
              placeholder="userName"
              className="form-control w-100 border-end"
            />
          </div>
          <div className="">
            <label htmlFor="userAge">userAge :</label>
            <input
              type="number"
              placeholder="userAge"
              className="form-control w-100 border-end"
            />
          </div>
          <div className="">
            <label htmlFor="userEmail">userEmail :</label>
            <input
              type="email"
              placeholder="userEmail"
              className="form-control w-100 border-end"
            />
          </div>

          <div className="">
            <label htmlFor="userPassword">userPassword :</label>
            <input
              type="password"
              placeholder="userPassword"
              className="form-control w-100 border-end"
            />
          </div>

          <div className="">
            <button className="btn btn-success">send Message</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
