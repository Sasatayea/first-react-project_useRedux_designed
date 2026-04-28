import { Link } from "react-router"
import { motion } from "framer-motion";

const features = [
    {
        icon: "🎥",
        title: "Discover Movies",
        desc: "Browse through an extensive collection of movies. CineFlix offers a beautifully designed interface that mimics premium streaming platforms, allowing you to seamlessly find your next favourite film."
    },
    {
        icon: "⭐",
        title: "Personal Watchlist",
        desc: "Never forget a movie again. Add films to your personal watchlist with a single click, and access them anytime. Your list is saved securely so you can always pick up where you left off."
    },
    {
        icon: "🚀",
        title: "Modern Technology",
        desc: "Built with React, Redux, Framer Motion and modern CSS techniques. CineFlix demonstrates high performance, fluid animations, and a responsive design that adapts flawlessly to any screen."
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
        opacity: 1, y: 0,
        transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }),
};

const About = () => {
    return (
        <div style={{ padding: "60px 20px", maxWidth: "900px", margin: "0 auto", color: "var(--primary)" }}>
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ textAlign: "center", marginBottom: "60px" }}
            >
                <h1 style={{ fontSize: "3rem", fontWeight: "900", marginBottom: "15px" }}>
                    About <span style={{ color: "var(--accent)" }}>CineFlix</span>
                </h1>
                <p style={{ fontSize: "1.15rem", color: "var(--secondary)", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
                    Your ultimate destination for discovering, tracking, and exploring the world of cinema.
                </p>
            </motion.div>

            {/* Feature Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                {features.map((f, i) => (
                    <motion.div
                        key={f.title}
                        custom={i}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                        whileHover={{ scale: 1.02, y: -4 }}
                        className="glassmorphism-card"
                        style={{ padding: "32px", borderRadius: "16px", cursor: "default" }}
                    >
                        <h2 style={{ display: "flex", alignItems: "center", gap: "12px", margin: "0 0 14px 0", fontSize: "1.4rem" }}>
                            <span style={{ fontSize: "1.6rem" }}>{f.icon}</span>
                            {f.title}
                        </h2>
                        <p style={{ color: "var(--secondary)", lineHeight: "1.7", margin: 0 }}>{f.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* CTA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{ textAlign: "center", marginTop: "60px" }}
            >
                <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }} style={{ display: "inline-block" }}>
                    <Link to="/" style={{
                        display: "inline-block",
                        backgroundColor: "var(--accent)", color: "#fff",
                        textDecoration: "none", padding: "13px 34px",
                        borderRadius: "25px", fontWeight: "700", fontSize: "1.05rem",
                        boxShadow: "0 4px 20px rgba(229, 9, 20, 0.45)",
                    }}>
                        Start Exploring
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default About;