import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const URL = "https://links.papareact.com";
const products = ["gi1", "6ff", "7ma"];
function Banner() {
  return (
    <div className="relative">
      <div className="absolute w-full h-32 bg-gradient-to-t from-gray-100 to-transparent bottom-0 z-20" />
      <Carousel
        showThumbs={false}
        autoPlay // auto slide
        infiniteLoop // loop slides
        interval={5000} // slide change interval
        showStatus={false} // hide status (1/3)
        showIndicators={false}
        swipeable
      >
        {products.map((product, index) => (
          <div key={index}>
            <img
              loading="lazy"
              src={`${URL}/${product}`}
              alt={`Slide ${index}`}
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
}

export default Banner;
