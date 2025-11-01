import React from "react";

export default function RatingCard({ rating, setRating, setSubmitted }) {
  const ratings = [1, 2, 3, 4, 5];

  return (
    <div className="card">
      <div className="star">★</div>
      <h2>How did we do?</h2>
      <p className="text">
        Please let us know how we did with your support request. All feedback is appreciated to help us improve our offering!
      </p>

      <div className="rating-buttons">
        {ratings.map((num) => (
          <button
            key={num}
            className={`circle ${rating === num ? "active" : ""}`}
            onClick={() => setRating(num)}
          >
            {num}
          </button>
        ))}
      </div>

      <button
        className="submit"
        disabled={!rating}
        onClick={() => setSubmitted(true)}
      >
        SUBMIT
      </button>
    </div>
  );
}
