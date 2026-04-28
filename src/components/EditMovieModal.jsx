import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateMovieAction } from "../redux/slices/movies";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";

const EditMovieModal = ({ movie, isOpen, onClose }) => {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        original_title: "",
        vote_average: "",
        release_date: "",
        poster_path: "",
    });
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (movie && isOpen) {
            setFormData({
                ...movie,
                release_date: movie.release_date ? movie.release_date.substring(0, 10) : ""
            });
        }
    }, [movie, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await dispatch(updateMovieAction(formData));
            onClose();
        } catch (error) {
            console.error("Failed to update movie:", error);
        } finally {
            setIsSaving(false);
        }
    };

    if (!isOpen) return null;

    // Use Portal to render the modal at the document body level
    // This avoids clipping and positioning issues from parent transforms/perspective
    return createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={overlayStyle}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    style={modalStyle}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div style={headerStyle}>
                        <h2 style={titleStyle}>Edit Movie</h2>
                        <button onClick={onClose} style={closeButtonStyle}>×</button>
                    </div>

                    <form onSubmit={handleSubmit} style={formStyle}>
                        <div style={contentLayout}>
                            <div style={posterSection}>
                                <img 
                                    src={formData.poster_path ? `https://image.tmdb.org/t/p/w500${formData.poster_path}` : ""} 
                                    alt="Preview" 
                                    style={previewPosterStyle}
                                    onError={(e) => { e.target.src = "https://via.placeholder.com/200x300?text=No+Image"; }}
                                />
                                <div style={ratingBadgeStyle}>
                                    ★ {formData.vote_average || "0.0"}
                                </div>
                            </div>

                            <div style={fieldsSection}>
                                <div style={inputGroup}>
                                    <label style={labelStyle}>Title</label>
                                    <input
                                        type="text"
                                        name="original_title"
                                        value={formData.original_title}
                                        onChange={handleChange}
                                        style={inputStyle}
                                        required
                                    />
                                </div>

                                <div style={rowStyle}>
                                    <div style={{...inputGroup, flex: 1}}>
                                        <label style={labelStyle}>Rating</label>
                                        <input
                                            type="number"
                                            step="0.1"
                                            name="vote_average"
                                            value={formData.vote_average}
                                            onChange={handleChange}
                                            style={inputStyle}
                                            required
                                        />
                                    </div>
                                    <div style={{...inputGroup, flex: 1}}>
                                        <label style={labelStyle}>Release Date</label>
                                        <input
                                            type="date"
                                            name="release_date"
                                            value={formData.release_date}
                                            onChange={handleChange}
                                            style={inputStyle}
                                            required
                                        />
                                    </div>
                                </div>

                                <div style={inputGroup}>
                                    <label style={labelStyle}>Poster Path</label>
                                    <input
                                        type="text"
                                        name="poster_path"
                                        value={formData.poster_path}
                                        onChange={handleChange}
                                        style={inputStyle}
                                        placeholder="/path-to-image.jpg"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div style={footerStyle}>
                            <button type="button" onClick={onClose} style={cancelButtonStyle}>
                                Cancel
                            </button>
                            <button type="submit" disabled={isSaving} style={saveButtonStyle}>
                                {isSaving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
};

/* Styles */
const overlayStyle = {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    backdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px"
};

const modalStyle = {
    backgroundColor: "#141414",
    borderRadius: "24px",
    width: "95%",
    maxWidth: "850px",
    maxHeight: "92vh",
    overflowY: "auto",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 30px 70px rgba(0, 0, 0, 0.7)",
    display: "flex",
    flexDirection: "column"
};

const headerStyle = {
    padding: "24px 32px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
};

const titleStyle = {
    margin: 0,
    color: "#fff",
    fontSize: "1.75rem",
    fontWeight: "800",
    letterSpacing: "-0.5px"
};

const closeButtonStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "rgba(255, 255, 255, 0.5)",
    fontSize: "1.25rem",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s"
};

const formStyle = {
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "24px"
};

const contentLayout = {
    display: "flex",
    gap: "40px",
    flexWrap: "wrap"
};

const posterSection = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    alignItems: "center",
    flexShrink: 0
};

const previewPosterStyle = {
    width: "220px",
    height: "330px",
    objectFit: "cover",
    borderRadius: "16px",
    border: "2px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)"
};

const ratingBadgeStyle = {
    backgroundColor: "rgba(229, 9, 20, 0.15)",
    color: "#ff3d47",
    padding: "6px 20px",
    borderRadius: "20px",
    fontWeight: "700",
    fontSize: "1rem",
    border: "1px solid rgba(229, 9, 20, 0.3)"
};

const fieldsSection = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    minWidth: "320px"
};

const inputGroup = {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
};

const labelStyle = {
    color: "rgba(255, 255, 255, 0.4)",
    fontSize: "0.85rem",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "1px"
};

const inputStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "12px",
    padding: "14px 18px",
    color: "#fff",
    fontSize: "1rem",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
    transition: "border-color 0.2s"
};

const rowStyle = {
    display: "flex",
    gap: "20px"
};

const footerStyle = {
    marginTop: "10px",
    display: "flex",
    justifyContent: "flex-end",
    gap: "16px"
};

const cancelButtonStyle = {
    backgroundColor: "transparent",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "rgba(255, 255, 255, 0.6)",
    padding: "14px 28px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "1rem",
    transition: "all 0.2s"
};

const saveButtonStyle = {
    backgroundColor: "#e50914",
    border: "none",
    color: "#fff",
    padding: "14px 40px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "1rem",
    boxShadow: "0 8px 20px rgba(229, 9, 20, 0.3)",
    transition: "all 0.2s"
};

export default EditMovieModal;