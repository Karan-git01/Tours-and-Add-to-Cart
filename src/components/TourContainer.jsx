import React, { useState } from "react";

const TourContainer = ({ id, image, name, description, price, removeTour }) => {
  const [readMore, setReadMore] = useState(false);

  const info = readMore ? description : `${description.substring(0, 200)}...`;

  function readMoreHandler() {
    setReadMore(!readMore);
  }
  function removeTourHandler() {
    removeTour(id);
  }

  return (
    <div>
      <div className="card">
        <img src={image} alt={name} />
        <div className="tour-details">
          <h4 className="tour-price">${price.toLocaleString("en-IN")}</h4>
          <h4 className="tour-name">{name}</h4>
        </div>
        <div className="tour-description">
          {info}
          <span onClick={readMoreHandler}>
            {readMore ? ` Show Less` : ` Read More`}
          </span>
        </div>
        <button onClick={removeTourHandler} className="button">
          Not Interested
        </button>
      </div>
    </div>
  );
};

export default TourContainer;
