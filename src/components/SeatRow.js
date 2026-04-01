import React from "react";
import Seat from "./Seat";

const SeatRow = ({ row, toggleSeat }) => {
  return (
    <div className="row">
      {row.map((seat) => (
        <Seat key={seat.id} seat={seat} toggleSeat={toggleSeat} />
      ))}
    </div>
  );
};

export default SeatRow;
