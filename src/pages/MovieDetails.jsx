import { useState, useEffect } from "react"
import axios from "axios"
import { useParams } from "react-router"
import SimpleBackdrop from "../components/spinner"


const MovieDetails = () => {

    const { moveId } = useParams()

    const [movie, setMovie] = useState(null)

    console.log(moveId)

    useEffect(() => {
        // Fetching from local API to ensure edits are reflected
        axios.get(`/api/movies/${moveId}`)
            .then(res => setMovie(res.data))
            .catch(err => {
                console.error("Local fetch failed, falling back to TMDB", err);
                // Fallback to TMDB if not found locally
                axios.get(`https://api.themoviedb.org/3/movie/${moveId}?api_key=9813ce01a72ca1bd2ae25f091898b1c7`)
                    .then(res => setMovie(res.data));
            });
    }, [moveId]);

    console.log(movie)
    if (!movie) return <SimpleBackdrop></SimpleBackdrop>

    const imgPath = "https://image.tmdb.org/t/p/w500";
    const backdropPath = "https://image.tmdb.org/t/p/original";
    return (
        <div
            style={{
                minHeight: "100vh",
                color: "white",
                backgroundImage: `url(${backdropPath + movie.backdrop_path})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* overlay */}
            <div
                style={{
                    backgroundColor: "rgba(0,0,0,0.8)",
                    minHeight: "100vh",
                    padding: "40px",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        gap: "30px",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {/* poster */}
                    <img
                        src={imgPath + movie.poster_path}
                        alt={movie.title}
                        style={{
                            width: "300px",
                            borderRadius: "10px",
                            boxShadow: "0 0 20px rgba(0,0,0,0.8)",
                        }}
                    />

                    {/* details */}
                    <div style={{ maxWidth: "600px" }}>
                        <h1 style={{ fontSize: "2.5rem" }}>{movie.title || movie.original_title}</h1>

                        <p style={{ color: "#bbb" }}>
                            {movie.release_date} {movie.runtime ? `• ${movie.runtime} min` : ""}
                        </p>

                        <p style={{ margin: "10px 0", color: "#1e90ff" }}>
                            ⭐ {typeof movie.vote_average === 'number' ? movie.vote_average.toFixed(1) : movie.vote_average} / 10
                        </p>

                        {/* genres */}
                        <div style={{ marginBottom: "15px" }}>
                            {movie.genres ? movie.genres.map((g) => (
                                <span
                                    key={g.id}
                                    style={{
                                        marginRight: "10px",
                                        backgroundColor: "#333",
                                        padding: "5px 10px",
                                        borderRadius: "5px",
                                        fontSize: "0.9rem",
                                    }}
                                >
                                    {g.name}
                                </span>
                            )) : movie.genre_ids ? (
                                <span style={{ color: "#777", fontSize: "0.9rem" }}>Genres: {movie.genre_ids.join(", ")}</span>
                            ) : null}
                        </div>

                        {/* overview */}
                        <p style={{ lineHeight: "1.6", color: "#ddd" }}>
                            {movie.overview}
                        </p>

                        {/* extra info */}
                        <div style={{ marginTop: "20px", color: "#aaa" }}>
                            <p>Language: {movie.original_language}</p>
                            <p>Status: {movie.status}</p>
                            <p>Popularity: {movie.popularity}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default MovieDetails;