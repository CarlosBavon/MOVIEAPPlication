import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    return (
        <div style={{ border: "1px solid #ccc", padding: 20, width: 250 }}>
            <Link to={`/movie/${encodeURIComponent(movie.title)}`}>
                <img src={movie.posterURL} alt={movie.title} style={{ width: "100%" }} />
            </Link>
            <h3>{movie.title}</h3>
            <p>{movie.description}</p>
            <p>⭐ Rating: {movie.rating}</p>
        </div>
    )
}

export default MovieCard;
//moviecard