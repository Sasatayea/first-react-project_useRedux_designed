import { Link } from "react-router"
import { incCounter } from "../redux/slices/counter";
import { useDispatch } from "react-redux";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EditMovieModal from "./EditMovieModal";

const MovieCard = (movie) => {
    const { original_title, vote_average, poster_path, release_date, id, onDelete, onUpdate } = movie;
    const imageUrl = `https://image.tmdb.org/t/p/w500${poster_path}`;
    const dispatch = useDispatch();
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const [hovered, setHovered] = useState(false);
    const [shine, setShine] = useState({ x: 50, y: 50 });
    const [added, setAdded] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const handleDelete = () => onDelete(id);

    const handleFavourite = async () => {
        try {
            await fetch("http://localhost:3000/favourite", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: Date.now(), movieId: id, original_title, vote_average, poster_path, release_date }),
            });
            dispatch(incCounter());
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        } catch (err) {
            console.log(err);
        }
    };

    /* ── 3D tilt + shine tracking ── */
    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const { left, top, width, height } = card.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        setTilt({ rotateX: -(y - 0.5) * 16, rotateY: (x - 0.5) * 16 });
        setShine({ x: x * 100, y: y * 100 });
    };

    /* ── Rating color ── */
    const ratingColor = vote_average >= 7.5 ? "#4ade80" : vote_average >= 5 ? "#f5c518" : "#ff6b6b";

    const year = release_date ? release_date.substring(0, 4) : "—";

    return (
        <div style={{ perspective: "1000px" }}>
            <motion.div
                ref={cardRef}
                animate={{
                    rotateX: tilt.rotateX,
                    rotateY: tilt.rotateY,
                    scale: hovered ? 1.04 : 1,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => { setHovered(false); setTilt({ rotateX: 0, rotateY: 0 }); }}
                style={{
                    position: "relative",
                    borderRadius: "16px",
                    overflow: "hidden",
                    width: "100%",
                    aspectRatio: "2 / 3",
                    cursor: "pointer",
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                    boxShadow: hovered
                        ? `0 25px 50px rgba(0,0,0,0.85), 0 0 30px rgba(${vote_average >= 7.5 ? "74,222,128" : "229,9,20"},0.12)`
                        : "0 8px 24px rgba(0,0,0,0.55)",
                    transition: "box-shadow 0.4s ease",
                }}
            >
                {/* ── Poster Image ── */}
                <motion.img
                    src={imageUrl}
                    alt={original_title}
                    animate={{ scale: hovered ? 1.1 : 1 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                        width: "100%", height: "100%",
                        objectFit: "cover", display: "block",
                    }}
                    onError={e => { e.target.src = "https://via.placeholder.com/300x450/1a1a1a/666?text=No+Image"; }}
                />

                {/* ── Shine sweep on hover ── */}
                <AnimatePresence>
                    {hovered && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            style={{
                                position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1,
                                background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255,255,255,0.08) 0%, transparent 60%)`,
                                transition: "background 0.1s",
                            }}
                        />
                    )}
                </AnimatePresence>

                {/* ── Top badges ── */}
                <div style={{
                    position: "absolute", top: "12px", left: "12px", right: "12px",
                    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                    zIndex: 4, pointerEvents: "none"
                }}>
                    {/* Rating pill */}
                    <div style={{
                        display: "flex", alignItems: "center", gap: "4px",
                        background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)",
                        padding: "4px 9px", borderRadius: "20px",
                        border: `1px solid ${ratingColor}44`,
                    }}>
                        <span style={{ color: ratingColor, fontSize: "0.75rem" }}>★</span>
                        <span style={{ color: ratingColor, fontSize: "0.78rem", fontWeight: "800" }}>
                            {Number(vote_average).toFixed(1)}
                        </span>
                    </div>
                    {/* Year badge */}
                    <div style={{
                        background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)",
                        padding: "4px 9px", borderRadius: "20px",
                        color: "rgba(255,255,255,0.7)", fontSize: "0.72rem", fontWeight: "600",
                        border: "1px solid rgba(255,255,255,0.1)"
                    }}>
                        {year}
                    </div>
                </div>

                {/* ── Bottom gradient + info ── */}
                <div style={{
                    position: "absolute", bottom: 0, left: 0, width: "100%",
                    background: "linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.85) 35%, rgba(10,10,10,0.4) 65%, transparent 100%)",
                    padding: "60px 14px 14px",
                    zIndex: 2, pointerEvents: "none",
                }}>
                    <div style={{
                        fontWeight: "800", fontSize: "1rem", color: "#fff",
                        textShadow: "0 2px 8px rgba(0,0,0,0.9)",
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                        lineHeight: 1.3, marginBottom: "2px"
                    }}>
                        {original_title}
                    </div>
                </div>

                {/* ── Hover Action Overlay ── */}
                <motion.div
                    animate={{ opacity: hovered ? 1 : 0 }}
                    transition={{ duration: 0.25 }}
                    style={{
                        position: "absolute", inset: 0,
                        background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.2) 100%)",
                        display: "flex", flexDirection: "column",
                        justifyContent: "flex-end",
                        padding: "16px",
                        gap: "8px",
                        zIndex: 3,
                        pointerEvents: hovered ? "auto" : "none",
                        backdropFilter: hovered ? "blur(2px)" : "none",
                    }}
                >
                    {/* Title visible in overlay */}
                    <div style={{
                        fontWeight: "800", fontSize: "1rem", color: "#fff",
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                        marginBottom: "4px"
                    }}>{original_title}</div>

                    {/* Action buttons row */}
                    <div style={{ display: "flex", gap: "8px" }}>
                        {/* Watch button */}
                        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ flex: 1 }}>
                            <Link
                                to={`/movies/${id}`}
                                style={{
                                    display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                                    backgroundColor: "var(--accent, #e50914)", color: "#fff",
                                    textDecoration: "none", padding: "10px",
                                    borderRadius: "12px", fontSize: "0.88rem", fontWeight: "700",
                                    boxShadow: "0 4px 20px rgba(229,9,20,0.5)",
                                    letterSpacing: "0.3px",
                                }}
                            >
                                <span>▶</span> Watch
                            </Link>
                        </motion.div>

                        {/* Edit button */}
                        <motion.button
                            onClick={(e) => { e.stopPropagation(); setIsEditModalOpen(true); }}
                            whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                display: "flex", alignItems: "center", justifyContent: "center",
                                backgroundColor: "rgba(255,255,255,0.1)",
                                border: "1px solid rgba(255,255,255,0.2)",
                                color: "#fff",
                                padding: "9px 12px", borderRadius: "12px",
                                fontSize: "1rem", fontWeight: "600", cursor: "pointer",
                                minWidth: "44px",
                            }}
                        >
                            ✎
                        </motion.button>
                    </div>

                    {/* Bottom row: Add + Remove */}
                    <div style={{ display: "flex", gap: "8px" }}>
                        <motion.button
                            onClick={handleFavourite}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "5px",
                                backgroundColor: added ? "rgba(74,222,128,0.2)" : "rgba(255,255,255,0.1)",
                                border: added ? "1px solid rgba(74,222,128,0.5)" : "1px solid rgba(255,255,255,0.2)",
                                color: added ? "#4ade80" : "#fff",
                                padding: "9px 12px", borderRadius: "12px",
                                fontSize: "0.82rem", fontWeight: "600", cursor: "pointer",
                                transition: "background 0.3s, border 0.3s, color 0.3s",
                            }}
                        >
                            {added ? "✓ Added" : "＋ List"}
                        </motion.button>

                        <motion.button
                            onClick={handleDelete}
                            whileHover={{ scale: 1.04, backgroundColor: "rgba(229,9,20,0.25)" }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                display: "flex", alignItems: "center", justifyContent: "center",
                                backgroundColor: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,100,100,0.25)",
                                color: "#ff6b6b",
                                padding: "9px 12px", borderRadius: "12px",
                                fontSize: "0.82rem", fontWeight: "600", cursor: "pointer",
                                minWidth: "44px",
                            }}
                        >
                            🗑
                        </motion.button>
                    </div>
                </motion.div>
            </motion.div>

            <EditMovieModal
                movie={movie}
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSave={(updatedData) => {
                    onUpdate(id, updatedData);
                    setIsEditModalOpen(false);
                }}
            />
        </div>
    );
};

export default MovieCard;


