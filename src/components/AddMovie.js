//movie component
import { useState } from "react";

function AddMovie({ addMovie }) {
    const [newMovie, setNewMovie] = useState({
        title: "",
        description: "",
        posterURL: "",
        rating: 1,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewMovie({ ...newMovie, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        addMovie({ ...newMovie, rating: Number(newMovie.rating) });
        setNewMovie({ title: "", description: "", posterURL: "", rating: 1 });
    }

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
            <input name="title" placeholder="Title" value={newMovie.title} onChange={handleChange} required />
            <input name="description" placeholder="Description" value={newMovie.description} onChange={handleChange} required />
            <input name="posterURL" placeholder="Poster URL" value={newMovie.posterURL} onChange={handleChange} required />
            <input name="rating" type="number" min="1" max="5" value={newMovie.rating} onChange={handleChange} required />
            <button type="submit">Add Movie</button>
        </form>
    )
}

export default AddMovie;