import Card from "../../components/Card";
import poert1 from "../../assets/images/poert1.png";

import port2 from "../../assets/images/port2.png";

import port3 from "../../assets/images/port3.png";

const Portfolio = () => {
  const cards = [
    {
      img: poert1,
    },
    {
      img: port2,
    },
    {
      img: port3,
    },
    {
      img: poert1,
    },
    {
      img: port2,
    },
    {
      img: port3,
    },
  ];

  return (
    <div
      style={{ minHeight: "calc(-112px + 100vh)" }}
      className="portfolio pt-5"
    >
      <div className="mb-4">
        <div className="pt-4">
          <div className="text-center">
            <h2 className="text-uppercase mb-3 fs-1 fw-bolder">
              Portfolio Component
            </h2>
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
          <div className="container">
            <div className="row g-5">
              {cards.map((card, index) => (
                <Card key={index} img={card.img} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
