import React, { useState } from "react";
import { TextField, Button, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function Login() {
    const { t } = useTranslation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Logging in with:", { email, password });
        // Add your login logic here
    };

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
    };

    return (
        <div style={{
            minHeight: "calc(100vh - 64px)",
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
                filter: "blur(40px)", pointerEvents: "none"
            }} />
            
            {/* Card */}
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                    width: "100%",
                    maxWidth: "450px",
                    background: "rgba(18,18,18,0.75)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "24px",
                    padding: "48px 44px",
                    boxShadow: "0 30px 80px rgba(0,0,0,0.7)",
                    position: "relative",
                    zIndex: 1,
                }}
            >
                <div style={{ textAlign: "center", marginBottom: "36px" }}>
                    <div style={{ fontSize: "2.5rem", marginBottom: "8px" }}>🔐</div>
                    <h1 style={{ margin: "0 0 8px 0", fontSize: "2rem", fontWeight: "900", color: "#fff" }}>
                        {t("login")}
                    </h1>
                    <p style={{ margin: 0, color: "rgba(255,255,255,0.45)", fontSize: "0.95rem" }}>
                        {t("welcome_back")}
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <TextField
                        label={t("email")}
                        type="email"
                        fullWidth
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        variant="filled"
                        sx={fieldSx}
                        required
                    />
                    <TextField
                        label={t("password")}
                        type="password"
                        fullWidth
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        variant="filled"
                        sx={fieldSx}
                        required
                    />

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ marginTop: "10px" }}>
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            size="large"
                            sx={{
                                py: 1.8,
                                backgroundColor: "var(--accent)",
                                fontWeight: "800",
                                fontSize: "1.05rem",
                                borderRadius: "12px",
                                textTransform: "none",
                                boxShadow: "0 4px 20px rgba(229,9,20,0.45)",
                                "&:hover": {
                                    backgroundColor: "#ff1f1f",
                                    boxShadow: "0 8px 30px rgba(229,9,20,0.65)",
                                }
                            }}
                        >
                            {t("login")}
                        </Button>
                    </motion.div>

                    <p style={{ textAlign: "center", color: "rgba(255,255,255,0.35)", fontSize: "0.85rem", margin: "10px 0 0 0" }}>
                        {t("dont_have_account")}{" "}
                        <Link to="/register" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: "600" }}>
                            {t("register")}
                        </Link>
                    </p>
                </form>
            </motion.div>
        </div>
    );
}
