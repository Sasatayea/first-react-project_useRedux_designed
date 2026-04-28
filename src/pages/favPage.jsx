import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { favouriteAction } from "../redux/slices/favourite";
import { decCounter } from "../redux/slices/counter";
import { motion, AnimatePresence } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, scale: 0.85, transition: { duration: 0.3 } },
};

const FavPage = () => {
  const dispatch = useDispatch();
  const { favourites, isLoading, error } = useSelector((state) => state.favourite);

  useEffect(() => { console.log(favourites); }, [favourites]);
  useEffect(() => { dispatch(favouriteAction()); }, [dispatch]);

  const handleRemove = async (id) => {
    try {
      await fetch(`http://localhost:3000/favourite/${id}`, { method: "DELETE" });
      dispatch(favouriteAction());
      dispatch(decCounter());
    } catch (err) {
      console.log(err);
    }
  };

  if (isLoading) return (
    <div style={{ display: "flex", justifyContent: "center", padding: "50px", color: "var(--primary)" }}>
      <h2>Loading Watchlist...</h2>
    </div>
  );
  if (error) return (
    <div style={{ textAlign: "center", color: "var(--accent)", padding: "50px" }}>
      <h2>Error: {error}</h2>
    </div>
  );

  return (
    <div style={{ padding: "40px", maxWidth: "1400px", margin: "0 auto" }}>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: "30px", borderBottom: "1px solid var(--glass-border)", paddingBottom: "10px" }}
      >
        <h1 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--primary)", margin: 0 }}>
          My <span style={{ color: "var(--accent)" }}>Watchlist</span>
        </h1>
        <p style={{ color: "var(--secondary)", marginTop: "5px" }}>Movies you've saved to watch later.</p>
      </motion.div>

      {/* Empty State */}
      {favourites.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ textAlign: "center", padding: "60px 20px", color: "var(--secondary)", background: "rgba(255,255,255,0.02)", borderRadius: "15px", border: "1px dashed var(--glass-border)" }}
        >
          <h3 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>Your watchlist is empty</h3>
          <p>Explore movies and add them here!</p>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "30px" }}
        >
          <AnimatePresence>
            {favourites.map((movie) => (
              <FavCard key={movie.id} movie={movie} onRemove={handleRemove} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

/* ── Individual Fav Card with 3D tilt ── */
const FavCard = ({ movie, onRemove }) => {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setTilt({ rotateX: -y * 16, rotateY: x * 16 });
  };

  return (
    <motion.div
      variants={cardVariants}
      exit="exit"
      layout
      style={{ perspective: "1000px" }}
    >
      <motion.div
        ref={cardRef}
        animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, scale: hovered ? 1.05 : 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setTilt({ rotateX: 0, rotateY: 0 }); }}
        style={{
          position: "relative", backgroundColor: "var(--surface)", color: "var(--primary)",
          borderRadius: "12px", overflow: "hidden", width: "100%", aspectRatio: "2 / 3",
          cursor: "pointer", transformStyle: "preserve-3d", willChange: "transform",
          boxShadow: hovered ? "0 30px 60px rgba(0,0,0,0.9), 0 0 20px rgba(229,9,20,0.15)" : "0 10px 30px rgba(0,0,0,0.6)",
          transition: "box-shadow 0.4s ease",
        }}
      >
        <motion.img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.original_title}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* Gradient */}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(to top, rgba(20,20,20,1) 0%, rgba(20,20,20,0.5) 40%, transparent 100%)", pointerEvents: "none" }} />

        {/* Info */}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: "20px 15px 15px", zIndex: 2, pointerEvents: "none" }}>
          <div style={{ fontWeight: "800", fontSize: "1.1rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{movie.original_title}</div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.85rem" }}>
            <span style={{ color: "#f5c518" }}>★</span>
            <span style={{ fontWeight: "600", color: "#fff" }}>{movie.vote_average}</span>
          </div>
        </div>

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "absolute", top: 0, left: 0, width: "100%", height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)", display: "flex", flexDirection: "column",
            justifyContent: "center", alignItems: "center", padding: "20px", zIndex: 3,
            backdropFilter: "blur(3px)", pointerEvents: hovered ? "auto" : "none",
          }}
        >
          <motion.button
            onClick={(e) => { e.stopPropagation(); onRemove(movie.id); }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            style={{
              backgroundColor: "rgba(229,9,20,0.9)", color: "#fff", border: "none",
              padding: "10px 20px", borderRadius: "20px", cursor: "pointer",
              width: "100%", fontWeight: "600", fontSize: "0.9rem",
              boxShadow: "0 4px 15px rgba(229,9,20,0.5)",
            }}
          >Remove from List</motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default FavPage;