import React from "react";

const MovieSelector = ({ movies, selectedMovie, setSelectedMovie }) => {
  return (
    <select
      value={selectedMovie.name}
      onChange={(e) =>
        setSelectedMovie(movies.find((m) => m.name === e.target.value))
      }
    >
      {movies.map((movie) => (
        <option key={movie.name} value={movie.name}>
          {movie.name} (${movie.price})
        </option>
      ))}
    </select>
  );
};

export default MovieSelector;
