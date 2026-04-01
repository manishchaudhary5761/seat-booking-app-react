import React from "react";

const BookingSummary = ({
  selectedSeats,
  selectedMovie,
  bookSeats,
  cancelSeats,
}) => {
  return (
    <div className="summary">
      <h3>Selected Seats: {selectedSeats.length || "No seat Selected"}</h3>
      <h3>Total Price: ${selectedSeats.length * selectedMovie.price}</h3>
      <button onClick={bookSeats}>Continue</button>
      <button onClick={cancelSeats}>Cancel</button>
    </div>
  );
};

export default BookingSummary;
