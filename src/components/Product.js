import Image from "next/image";
import { useState } from "react";
import { StarIcon } from "@heroicons/react/24/solid";
import CurrencyFormat from "react-currency-format";
const MIN_RATING = 1;
const MAX_RATING = 5;
function Product({ id, title, price, description, category, image }) {
  const [rating] = useState(
    Math.floor(Math.random() * (MAX_RATING - MIN_RATING + 1)) + MIN_RATING
  );
  const [hasPrime] = useState(Math.random() < 0.5);
  return (
    <div className="relative flex flex-col m-5 bg-white z-30 p-10">
      <p className="absolute top-2 right-2 italic text-sm text-gray-400">
        {category}
      </p>
      <Image
        src={image}
        alt={title}
        height={200}
        width={200}
        objectFit="contain"
      />
      <p className="my-5">{title}</p>
      <div className="flex">
        {Array(rating)
          .fill()
          .map((_, i) => (
            <StarIcon className="h-5 text-yellow-500" />
          ))}
      </div>
      <p className="text-xs my-2 line-clamp-2">{description}</p>
      <div className="mb-5">
        <CurrencyFormat
          value={price} // The numeric value
          displayType={"text"} // "text" means read-only
          thousandSeparator={true} // Adds comma for thousands
          prefix={"$"} // Currency symbol (₹ for INR, $ for USD)
          decimalScale={2} // Optional: show 2 decimal places
          fixedDecimalScale={true} // Ensures decimal places always show
          renderText={(value) => <span>{value}</span>} // How to display
        />
      </div>
      {hasPrime && (
        <div className="flex items-center space-x-3 -mt-3 mb-3">
          <img src="/prime.png" alt="" style={{ height: "15px" }} />
          <p className="text-xs text-gray-500">FREE Next-day Delivery</p>
        </div>
      )}
      <button className="mt-auto button active:from-yellow-500">
        Add to Basket
      </button>
    </div>
  );
}

export default Product;
