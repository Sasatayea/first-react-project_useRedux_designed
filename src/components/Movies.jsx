// import { v4 as uuid } from "uuid"
import Movie from "./Movie";
import AddMovie from "./AddMovie";
import SimpleBackdrop from "./spinner";
import { useEffect } from "react";
import { moviesAction } from "../redux/slices/movies";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";

/* ── Stagger variants ── */
const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.07, delayChildren: 0.1 },
    },
};
const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const Movies = () => {
    const dispatch = useDispatch();
    const { movies, isLoading, error } = useSelector((state) => state.movies);

    useEffect(() => {
        dispatch(moviesAction());
    }, [dispatch]);

    const handleDelete = async (id) => {
        try {
            await fetch(`/api/movies/${id}`, { method: "DELETE" });
            dispatch(moviesAction());
        } catch (err) {
            console.log(err);
        }
    };

    const handleUpdate = async (id, updatedMovie) => {
        try {
            await fetch(`/api/movies/${id}`, {
                method: "PUT", // أو PATCH
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedMovie),
            });

            dispatch(moviesAction());
        } catch (err) {
            console.log(err);
        }
    };

    if (isLoading) return <SimpleBackdrop />;
    if (error) return <h2>Error: {error}</h2>;

    return (
        <div>
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                    gap: "30px",
                    padding: "40px",
                    maxWidth: "1400px",
                    margin: "0 auto",
                    backgroundColor: "var(--background)"
                }}
            >
                {movies.map((u) => (
                    <motion.div variants={itemVariants} key={u.id}>
                        <Movie {...u} onDelete={handleDelete} onUpdate={handleUpdate} />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default Movies;
