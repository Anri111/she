import React, { useState } from "react";
import RatingCard from "./components/RatingCard";
import ThankYouCard from "./components/ThankYouCard";
import "./index.css";

export default function App() {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(null);

  return (
    <div className="app">
      {!submitted ? (
        <RatingCard
          rating={rating}
          setRating={setRating}
          setSubmitted={setSubmitted}
        />
      ) : (
        <ThankYouCard rating={rating} />
      )}
    </div>
  );
}
