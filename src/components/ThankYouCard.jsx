import React from "react";

export default function ThankYouCard({ rating }) {
  return (
    <div className="card center">
      <img
        src="https://cdn-icons-png.flaticon.com/512/992/992700.png"
        alt="thank you"
        className="thank-img"
      />
      <div className="selected">You selected {rating} out of 5</div>
      <h2>Thank you!</h2>
      <p className="text">
        We appreciate you taking the time to give a rating.  
        If you ever need more support, don’t hesitate to get in touch!
      </p>
    </div>
  );
}
