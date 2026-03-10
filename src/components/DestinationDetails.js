import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { destinations } from "../data";

function DestinationDetails() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    const selected = destinations.find(
      d => d.id === parseInt(id)
    );
    setPlace(selected);
  }, [id]);

  if (!place) {
    return <h2>Destination not found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{place.name}</h2>
      <img 
        src={place.image} 
        alt={place.name} 
        width="400"
      />
      <p><strong>Location:</strong> {place.location}</p>
      <p>{place.description}</p>
    </div>
  );
}

export default DestinationDetails;