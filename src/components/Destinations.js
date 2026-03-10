import React, { useState } from "react";
import { destinations } from "../data";
import DestinationCard from "./DestinationCard";

function Destinations() {
  const [places] = useState(destinations);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Popular Destinations</h2>
      {places.map(place => (
        <DestinationCard key={place.id} place={place} />
      ))}
    </div>
  );
}

export default Destinations;