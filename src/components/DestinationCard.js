import React from "react";
import { Link } from "react-router-dom";

function DestinationCard({ place }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <img 
        src={place.image} 
        alt={place.name} 
        width="250"
        height="150"
      />
      <h3>{place.name}</h3>
      <p>{place.location}</p>
      <Link to={`/destinations/${place.id}`}>View Details</Link>
    </div>
  );
}

export default DestinationCard;