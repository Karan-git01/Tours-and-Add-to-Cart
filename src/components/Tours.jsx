import React from "react";
import TourContainer from "./TourContainer";

const Tours = ({tours, onRemoveTour}) => {
  return (
    <div >
      <div>
        <h1>Plan Your Trip</h1>
      </div>

      <div>
        {
            tours.map((tour)=>{
                return <TourContainer key={tour.id}{...tour} removeTour={onRemoveTour}></TourContainer>
            })
        }
      </div>

      
    </div>
  );
};

export default Tours;
