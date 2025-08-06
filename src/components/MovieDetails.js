import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const MovieDetails = ({ movies }) => {
    const { title } = useParams();
    const navigate = useNavigate();

    const movie = movies.find((m) => m.title === decodeURIComponent(title));

    if (!movie) return <h2>Movie not found!</h2>;

    return (
        <div style={{ textAlign: "center", padding: 20 }}>
            <h2>{movie.title}</h2>
            <p>{movie.description}</p>
            <iframe
                width="560"
                height="315"
                src={movie.trailer}
                title="Trailer"
                frameBorder="0"
                allowFullScreen
                style={{ margin: "20px 0" }}
            ></iframe>
            <br />
            <button onClick={() => navigate("/")}>← Back to Home</button>
        </div>
    );
};

export default MovieDetails;
