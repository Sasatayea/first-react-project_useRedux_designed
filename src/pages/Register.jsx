import React, { useState } from "react";
import {
    TextField, Button, ButtonGroup, ToggleButton, ToggleButtonGroup,
    Stack, MenuItem, FormControl, FormLabel, FormControlLabel,
    Radio, Checkbox, RadioGroup, Paper, Typography
} from "@mui/material";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Register() {
    const { t } = useTranslation();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // gender
    const [val, setVal] = useState(null);
    const handleChange = (event, x) => { setVal(x); };

    // Favorites
    const [countries, setCountries] = useState([]);
    const handleChange2 = (event) => { setCountries(event.target.value); };

    // Watch Preferences
    const [skills, setSkills] = useState([]);
    const handleChange3 = (event) => {
        const idx = skills.indexOf(event.target.value);
        if (idx === -1) setSkills([...skills, event.target.value]);
        else setSkills(skills.filter((skill) => skill !== event.target.value));
    };

    // Theme
    const [format, setFormat] = useState([]);
    const handleChange4 = (event, x) => { setFormat(x); };

    const handleSubmit = async () => {
        try {
            const response = await fetch("http://localhost:3000/userData", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: Date.now(), name, email, password,
                    gender: val, genres: countries,
                    preferences: skills, theme: format, userRole: "user"
                })
            });
            const data = await response.json();
            console.log("User Added", data);
            setName(""); setEmail(""); setPassword("");
            setVal(null); setCountries([]); setSkills([]); setFormat([]);
        } catch (error) {
            console.log("Error", error);
        }
    };

    /* ── Shared MUI field style ── */
    const fieldSx = {
        "& .MuiFilledInput-root": {
            backgroundColor: "rgba(255,255,255,0.04)",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.1)",
            transition: "border-color 0.3s, background 0.3s",
            "&:hover": { backgroundColor: "rgba(255,255,255,0.07)" },
            "&.Mui-focused": {
                backgroundColor: "rgba(255,255,255,0.07)",
                borderColor: "rgba(229,9,20,0.6)",
            },
            "&:before, &:after": { display: "none" },
        },
        "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.5)", fontWeight: 500 },
        "& .MuiInputLabel-root.Mui-focused": { color: "rgba(229,9,20,0.9)" },
        "& .MuiFilledInput-input": { color: "#fff" },
        "& .MuiSelect-icon": { color: "rgba(255,255,255,0.5)" },
    };

    const sectionVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
    };
    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.45 } },
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 20px",
            position: "relative",
            overflow: "hidden",
        }}>
            {/* Animated blobs */}
            <div style={{
                position: "absolute", top: "-20%", left: "-10%",
                width: "500px", height: "500px",
                background: "radial-gradient(circle, rgba(229,9,20,0.12) 0%, transparent 70%)",
                filter: "blur(40px)", pointerEvents: "none", animation: "floatBackground 12s ease infinite"
            }} />
            <div style={{
                position: "absolute", bottom: "-20%", right: "-10%",
                width: "400px", height: "400px",
                background: "radial-gradient(circle, rgba(229,9,20,0.08) 0%, transparent 70%)",
                filter: "blur(40px)", pointerEvents: "none", animation: "floatBackground 18s ease infinite reverse"
            }} />

            {/* Card */}
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                    width: "100%",
                    maxWidth: "500px",
                    background: "rgba(18,18,18,0.75)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "24px",
                    padding: "48px 44px",
                    boxShadow: "0 30px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04) inset",
                    position: "relative",
                    zIndex: 1,
                }}
            >
                {/* Top accent line */}
                <div style={{
                    position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
                    width: "50%", height: "2px",
                    background: "linear-gradient(90deg, transparent, rgba(229,9,20,0.8), transparent)",
                    borderRadius: "0 0 2px 2px"
                }} />

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    style={{ textAlign: "center", marginBottom: "36px" }}
                >
                    <div style={{ fontSize: "2rem", marginBottom: "8px" }}>🎬</div>
                    <h1 style={{ margin: "0 0 8px 0", fontSize: "2rem", fontWeight: "900", color: "#fff", letterSpacing: "-0.5px" }}>
                        {t("create_account").split(" ")[0]} <span style={{ color: "var(--accent)" }}>{t("create_account").split(" ")[1] || ""}</span>
                    </h1>
                    <p style={{ margin: 0, color: "rgba(255,255,255,0.45)", fontSize: "0.95rem" }}>
                        {t("join_cineflix")}
                    </p>
                </motion.div>

                {/* Fields */}
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    animate="visible"
                    style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                >
                    {[
                        { label: t("full_name"), value: name, setter: setName, type: "text" },
                        { label: t("email"), value: email, setter: setEmail, type: "email" },
                        { label: t("password"), value: password, setter: setPassword, type: "password" },
                    ].map(({ label, value, setter, type }) => (
                        <motion.div key={label} variants={itemVariants}>
                            <TextField
                                label={label}
                                type={type}
                                fullWidth
                                value={value}
                                onChange={(e) => setter(e.target.value)}
                                variant="filled"
                                sx={fieldSx}
                            />
                        </motion.div>
                    ))}

                    {/* Gender */}
                    <motion.div variants={itemVariants}>
                        <FormControl sx={{ width: "100%" }}>
                            <FormLabel sx={{ color: "rgba(255,255,255,0.5)", fontWeight: "600", mb: 1, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                {t("gender")}
                            </FormLabel>
                            <RadioGroup row value={val} onChange={handleChange}>
                                {[{ label: t("male"), val: "male" }, { label: t("female"), val: "female" }].map((g) => (
                                    <FormControlLabel
                                        key={g.val}
                                        value={g.val}
                                        label={g.label}
                                        sx={{ color: "rgba(255,255,255,0.75)", mr: 3 }}
                                        control={<Radio sx={{ color: "rgba(255,255,255,0.3)", "&.Mui-checked": { color: "var(--accent)" } }} />}
                                    />
                                ))}
                            </RadioGroup>
                        </FormControl>
                    </motion.div>

                    {/* Genres */}
                    <motion.div variants={itemVariants}>
                        <TextField
                            label={t("genres")}
                            value={countries}
                            select
                            onChange={handleChange2}
                            fullWidth
                            variant="filled"
                            slotProps={{ select: { multiple: true } }}
                            sx={{
                                ...fieldSx,
                                "& .MuiMenuItem-root": { color: "#fff", background: "#1e1e1e" }
                            }}
                        >
                            {["Action", "Comedy", "Horror", "Drama", "Sci-Fi", "Thriller"].map(g => (
                                <MenuItem key={g} value={g} sx={{ color: "#fff", background: "#1e1e1e", "&:hover": { background: "rgba(229,9,20,0.15)" } }}>
                                    {g}
                                </MenuItem>
                            ))}
                        </TextField>
                    </motion.div>

                    {/* Watch Preferences */}
                    <motion.div variants={itemVariants}>
                        <FormControl sx={{ width: "100%" }}>
                            <FormLabel sx={{ color: "rgba(255,255,255,0.5)", fontWeight: "600", mb: 1, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                {t("watch_preferences")}
                            </FormLabel>
                            <Stack direction="row" spacing={1} flexWrap="wrap">
                                {[{ label: t("movies_pref"), val: "Movies" }, { label: t("series_pref"), val: "Series" }, { label: t("anime_pref"), val: "Anime" }].map((pref) => (
                                    <motion.div key={pref.val} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                        <FormControlLabel
                                            label={pref.label}
                                            value={pref.val}
                                            onChange={handleChange3}
                                            sx={{ color: skills.includes(pref.val) ? "#fff" : "rgba(255,255,255,0.6)", transition: "color 0.2s", mr: 1 }}
                                            control={<Checkbox sx={{ color: "rgba(255,255,255,0.3)", "&.Mui-checked": { color: "var(--accent)" } }} />}
                                        />
                                    </motion.div>
                                ))}
                            </Stack>
                        </FormControl>
                    </motion.div>

                    {/* Theme */}
                    <motion.div variants={itemVariants}>
                        <FormControl sx={{ width: "100%" }}>
                            <FormLabel sx={{ color: "rgba(255,255,255,0.5)", fontWeight: "600", mb: 1.5, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                {t("theme")}
                            </FormLabel>
                            <ToggleButtonGroup
                                value={format}
                                exclusive
                                onChange={handleChange4}
                                fullWidth
                                sx={{
                                    gap: "8px",
                                    "& .MuiToggleButton-root": {
                                        color: "rgba(255,255,255,0.5)",
                                        border: "1px solid rgba(255,255,255,0.12) !important",
                                        borderRadius: "10px !important",
                                        padding: "10px",
                                        fontWeight: "600",
                                        transition: "all 0.2s",
                                    },
                                    "& .Mui-selected": {
                                        color: "#fff !important",
                                        backgroundColor: "rgba(229,9,20,0.2) !important",
                                        borderColor: "rgba(229,9,20,0.6) !important",
                                        boxShadow: "0 0 12px rgba(229,9,20,0.2)",
                                    },
                                }}
                            >
                                <ToggleButton value="dark">🌙 {t("dark")}</ToggleButton>
                                <ToggleButton value="light">☀️ {t("light")}</ToggleButton>
                            </ToggleButtonGroup>
                        </FormControl>
                    </motion.div>

                    {/* Submit */}
                    <motion.div
                        variants={itemVariants}
                        style={{ marginTop: "10px" }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Button
                            variant="contained"
                            fullWidth
                            size="large"
                            onClick={handleSubmit}
                            sx={{
                                mt: 1,
                                py: 1.8,
                                backgroundColor: "var(--accent)",
                                fontWeight: "800",
                                fontSize: "1.05rem",
                                borderRadius: "12px",
                                textTransform: "none",
                                letterSpacing: "0.3px",
                                boxShadow: "0 4px 20px rgba(229,9,20,0.45)",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    backgroundColor: "var(--accent-hover)",
                                    boxShadow: "0 8px 30px rgba(229,9,20,0.65)",
                                    transform: "translateY(-2px)",
                                }
                            }}
                        >
                            {t("create_account")}
                        </Button>
                    </motion.div>

                    <motion.p
                        variants={itemVariants}
                        style={{ textAlign: "center", color: "rgba(255,255,255,0.35)", fontSize: "0.85rem", margin: "4px 0 0 0" }}
                    >
                        {t("already_have_account")}{" "}
                        <span style={{ color: "var(--accent)", cursor: "pointer", fontWeight: "600" }}>{t("sign_in")}</span>
                    </motion.p>
                </motion.div>
            </motion.div>
        </div>
    );
}