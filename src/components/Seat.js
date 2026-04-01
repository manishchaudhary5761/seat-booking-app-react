import React from "react";

const Seat = ({ seat, toggleSeat }) => {
  const handleClick = () => {
    if (!seat.occupied) toggleSeat(seat.id);
  };

  return (
    <div
      className={`seat ${seat.occupied ? "occupied" : seat.selected ? "selected" : ""}`}
      onClick={handleClick}
    >
      {seat.id}
    </div>
  );
};

export default Seat;
