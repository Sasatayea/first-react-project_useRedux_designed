import { Link } from "react-router"
import Movies from "../components/Movies";
import { motion } from "framer-motion";

const heroContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
};
const heroItem = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const Home = () => {
    return (
        <div>
            {/* ── Cinematic Hero ── */}
            <motion.div
                variants={heroContainer}
                initial="hidden"
                animate="visible"
                style={{
                    padding: "90px 40px 50px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "20px",
                    position: "relative"
                }}
            >
                {/* Subtle glow behind title */}
                <div style={{
                    position: "absolute",
                    top: "50%", left: "50%",
                    transform: "translate(-50%,-50%)",
                    width: "500px", height: "200px",
                    background: "radial-gradient(ellipse, rgba(229,9,20,0.12) 0%, transparent 70%)",
                    pointerEvents: "none", filter: "blur(20px)"
                }} />

                <motion.div variants={heroItem} style={{
                    fontSize: "0.85rem", fontWeight: "600", letterSpacing: "4px",
                    textTransform: "uppercase", color: "var(--accent)", opacity: 0.9
                }}>
                    Discover · Watch · Explore
                </motion.div>

                <motion.h1 variants={heroItem} style={{
                    fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                    fontWeight: "900",
                    textTransform: "uppercase",
                    letterSpacing: "-1px",
                    textShadow: "0 4px 30px rgba(0,0,0,0.8)",
                    margin: 0,
                    lineHeight: 1.1
                }}>
                    Unlimited <span style={{ color: "var(--accent)" }}>Movies</span>
                </motion.h1>

                <motion.p variants={heroItem} style={{
                    fontSize: "1.15rem",
                    color: "var(--secondary)",
                    maxWidth: "560px",
                    lineHeight: "1.6",
                    textShadow: "0 2px 10px rgba(0,0,0,0.8)"
                }}>
                    Discover, save, and stream the best cinematic experiences right from your browser.
                </motion.p>

                <motion.div variants={heroItem} style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
                    <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                        <Link to="/favPage" style={{
                            backgroundColor: "var(--accent)", color: "#fff",
                            textDecoration: "none", padding: "12px 30px",
                            borderRadius: "25px", fontWeight: "700", fontSize: "1rem",
                            boxShadow: "0 4px 20px rgba(229,9,20,0.45)",
                            display: "inline-block"
                        }}>My Watchlist</Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                        <Link to="/addMovie" style={{
                            backgroundColor: "rgba(255,255,255,0.08)", color: "#fff",
                            textDecoration: "none", padding: "12px 30px",
                            borderRadius: "25px", fontWeight: "700", fontSize: "1rem",
                            border: "1px solid rgba(255,255,255,0.2)",
                            display: "inline-block"
                        }}>+ Add Movie</Link>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* ── Movie Grid ── */}
            <Movies />
        </div>
    );
};

export default Home;