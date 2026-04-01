import React, { useState } from "react";
import { movies } from "./data.js";
import MovieSelector from "./components/MovieSelector";
import SeatRow from "./components/SeatRow";
import BookingSummary from "./components/BookingSummary";
import "./style.css";

const generateSeats = () => {
  const rows = 5;
  const cols = 8;
  const seatLayout = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 1; c <= cols; c++) {
      row.push({
        id: `${String.fromCharCode(65 + r)}${c}`,
        selected: false,
        occupied: false,
      });
    }
    seatLayout.push(row);
  }
  return seatLayout;
};

const App = () => {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [seatLayout, setSeatLayout] = useState(generateSeats());
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seatId) => {
    const newLayout = seatLayout.map((row) =>
      row.map((seat) => {
        if (seat.id === seatId) {
          seat.selected = !seat.selected;
          if (seat.selected) setSelectedSeats([...selectedSeats, seatId]);
          else setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
        }
        return seat;
      }),
    );
    setSeatLayout(newLayout);
  };

  const bookSeats = () => {
    if (selectedSeats.length === 0) {
      alert("Oops no seat Selected");
      return;
    }
    alert("Yayy! Your Seats have been booked");
    const newLayout = seatLayout.map((row) =>
      row.map((seat) => {
        if (seat.selected) {
          seat.selected = false;
          seat.occupied = true;
        }
        return seat;
      }),
    );
    setSeatLayout(newLayout);
    setSelectedSeats([]);
  };

  const cancelSeats = () => {
    const newLayout = seatLayout.map((row) =>
      row.map((seat) => {
        if (seat.selected) seat.selected = false;
        return seat;
      }),
    );
    setSeatLayout(newLayout);
    setSelectedSeats([]);
  };

  return (
    <div className="container">
      <h1>Movie Seat Booking App</h1>
      <MovieSelector
        movies={movies}
        selectedMovie={selectedMovie}
        setSelectedMovie={setSelectedMovie}
      />
      <div className="screen">SCREEN</div>
      <div className="seat-container">
        {seatLayout.map((row, i) => (
          <SeatRow key={i} row={row} toggleSeat={toggleSeat} />
        ))}
      </div>
      <BookingSummary
        selectedSeats={selectedSeats}
        selectedMovie={selectedMovie}
        bookSeats={bookSeats}
        cancelSeats={cancelSeats}
      />
    </div>
  );
};

export default App;
