import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";
import Pic from './images/Portrait of a confident young smart looking man _ Premium AI-generated image.jpeg';
import MovieDetails from "./components/MovieDetails";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
    const [movies, setMovies] = useState([
        {
            title: "Inception",
            description: "A thief who steals corporate secrets...",
            posterURL: Pic,
            rating: 5,
        },
        {
            title: "Interstellar",
            description: "A team of explorers travel through a wormhole...",
            posterURL: "https://m.media-amazon.com/images/I/81IQZ2HHD-L._AC_SY679_.jpg",
            rating: 4,
        },
    ]);

    const [filterTitle, setFilterTitle] = useState("");
    const [filterRating, setFilterRating] = useState(0);

    const addMovie = (newMovie) => {
        setMovies([...movies, newMovie]);
    };

    const filteredMovies = movies.filter(
        (movie) =>
            movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
            movie.rating >= filterRating
    );

    return (
        <Router>
            <h1>🎬 Movie App</h1>
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Filter setFilterTitle={setFilterTitle} setFilterRating={setFilterRating} />
                            <AddMovie addMovie={addMovie} />
                            <MovieList movies={filteredMovies} />
                        </>
                    }
                />
                <Route path="/movie/:title" element={<MovieDetails movies={movies} />} />
            </Routes>
        </Router>
    );
};

export default App;
//Main App .js COMPONENT FILE