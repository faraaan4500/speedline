import Carousel from "react-bootstrap/Carousel";
import "./carousal.css";

function Caraousal() {
  return (

    <div className="carousel-container caraousal-size">
      <Carousel className="caraousal-size">
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://server.speedine.in/media/1-A_._Left_Banner__612x612px_6m1HHjQ.webp"
            alt="First slide"
          />

          <Carousel.Caption>
            <h3>First Slide</h3>
            <p>First slide description.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://server.speedine.in/media/1-A_._Left_Banner__612x612px_6m1HHjQ.webp"
            alt="Second slide"
          />

          <Carousel.Caption>
            <h3>Second Slide</h3>
            <p>Second slide description.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default Caraousal;