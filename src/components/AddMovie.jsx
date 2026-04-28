import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';


export default function AddMovie() {
    const { t } = useTranslation();

    const [movie, setMovie] = useState({
        original_title: "",
        vote_average: "",
        poster_path: "",
        release_date: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/movies", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...movie,
                    vote_average: Number(movie.vote_average)
                })
            });

            const data = await response.json();

            console.log("Movie Added", data);

            // reset form
            setMovie({
                original_title: "",
                vote_average: "",
                poster_path: "",
                release_date: ""
            });

        } catch (error) {
            console.log("Error ", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setMovie({ ...movie, [name]: value });
    };

    const formVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
    };
    const fieldVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
    };
    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
    };

    const fields = [
        { label: t("movie_title"), name: "original_title", type: "text", placeholder: "e.g. Inception" },
        { label: t("rating"), name: "vote_average", type: "number", placeholder: "8.8", step: "0.1", min: "0", max: "10" },
        { label: t("poster_url"), name: "poster_path", type: "text", placeholder: "/poster.jpg" },
        { label: t("release_date"), name: "release_date", type: "date" },
    ];

    return (
        <motion.div
            variants={formVariants}
            initial="hidden"
            animate="visible"
            style={{ display: "flex", justifyContent: "center", padding: "40px 20px" }}
        >
            <form
                onSubmit={handleSubmit}
                className="glassmorphism-card"
                style={{ width: "100%", maxWidth: "450px", padding: "40px", borderRadius: "20px", color: "var(--primary)", display: "flex", flexDirection: "column", gap: "20px" }}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{ textAlign: "center", marginBottom: "10px" }}
                >
                    <h2 style={{ fontSize: "2rem", fontWeight: "800", margin: 0 }}>
                        {t("add_movie_heading").split(" ")[0]} <span style={{ color: "var(--accent)" }}>{t("add_movie_heading").split(" ")[1] || ""}</span>
                    </h2>
                    <p style={{ color: "var(--secondary)", marginTop: "10px", fontSize: "0.9rem" }}>
                        {t("expand_universe")}
                    </p>
                </motion.div>

                <motion.div variants={fieldVariants} initial="hidden" animate="visible" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                    {fields.map((f) => (
                        <motion.div key={f.name} variants={itemVariants} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            <label style={{ fontSize: "0.9rem", fontWeight: "600", color: "var(--secondary)", paddingLeft: "5px" }}>{f.label}</label>
                            <motion.input
                                whileFocus={{ borderColor: "rgba(229,9,20,0.6)", scale: 1.01 }}
                                transition={{ duration: 0.2 }}
                                name={f.name}
                                type={f.type}
                                step={f.step}
                                min={f.min}
                                max={f.max}
                                value={movie[f.name]}
                                onChange={handleChange}
                                placeholder={f.placeholder}
                                style={inputStyle}
                                required
                            />
                        </motion.div>
                    ))}
                </motion.div>

                <motion.button
                    type='submit'
                    whileHover={{ scale: 1.03, y: -2, boxShadow: "0 8px 25px rgba(229, 9, 20, 0.6)" }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                        marginTop: "10px", padding: "14px", borderRadius: "10px",
                        border: "none", background: "var(--accent)", color: "#fff",
                        fontSize: "1rem", fontWeight: "700", cursor: "pointer",
                        boxShadow: "0 4px 15px rgba(229, 9, 20, 0.4)"
                    }}
                >
                    {t("add_movie_btn")}
                </motion.button>
            </form>
        </motion.div>
    );
}

const inputStyle = {
    width: "100%",
    padding: "14px 15px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.1)",
    outline: "none",
    background: "rgba(0,0,0,0.4)",
    color: "#fff",
    fontSize: "1rem",
    transition: "border-color 0.3s, background 0.3s",
};