import { Link } from "react-router";

const Footer = () => {
    return (
        <footer style={{
            position: "relative",
            background: "linear-gradient(180deg, transparent 0%, rgba(10, 10, 10, 0.95) 100%)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            color: "var(--secondary)",
            padding: "80px 40px 30px 40px",
            marginTop: "auto",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            fontFamily: "var(--font-family, 'Inter', sans-serif)",
            overflow: "hidden"
        }}>
            {/* Subtle top glow */}
            <div style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "60%",
                height: "1px",
                background: "linear-gradient(90deg, transparent, rgba(229, 9, 20, 0.5), transparent)",
                boxShadow: "0 0 20px rgba(229, 9, 20, 0.4)"
            }}></div>

            <div style={{
                maxWidth: "1100px",
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr",
                gap: "60px",
                marginBottom: "60px"
            }}>
                {/* Brand Section */}
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <Link to="/" style={{ textDecoration: "none" }}>
                        <h3 style={{ margin: "0", color: "var(--primary)", fontSize: "2rem", fontWeight: "900", letterSpacing: "-0.5px" }}>
                            CINE<span style={{color: "var(--accent)"}}>FLIX</span>
                        </h3>
                    </Link>
                    <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: "1.7", color: "rgba(255,255,255,0.6)", maxWidth: "320px" }}>
                        Redefining how you discover and track movies. Designed with precision and built for true cinephiles.
                    </p>
                </div>

                {/* Navigation */}
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <h4 style={{ color: "var(--primary)", fontSize: "1rem", fontWeight: "600", margin: 0, textTransform: "uppercase", letterSpacing: "1px" }}>Explore</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                        <Link to="/" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Home</Link>
                        <Link to="/about" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>About</Link>
                        <Link to="/favPage" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Watchlist</Link>
                        <Link to="/addMovie" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Add Movie</Link>
                    </div>
                </div>

                {/* Connect */}
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <h4 style={{ color: "var(--primary)", fontSize: "1rem", fontWeight: "600", margin: 0, textTransform: "uppercase", letterSpacing: "1px" }}>Connect</h4>
                    <p style={{ margin: 0, fontSize: "0.9rem", color: "rgba(255,255,255,0.6)" }}>Built by <span style={{ color: "var(--primary)", fontWeight: "500" }}>Mostafa</span></p>
                    
                    <div style={{ display: "flex", gap: "12px" }}>
                        <a 
                            href="https://www.facebook.com/mostafa.salah.tayea" 
                            target="_blank" 
                            rel="noreferrer"
                            style={socialBtnStyle}
                            onMouseEnter={handleSocialHover}
                            onMouseLeave={handleSocialLeave}
                        >
                            Facebook
                        </a>
                        <a 
                            href="https://wa.me/201118914020" 
                            target="_blank" 
                            rel="noreferrer"
                            style={socialBtnStyle}
                            onMouseEnter={handleSocialHover}
                            onMouseLeave={handleSocialLeave}
                        >
                            WhatsApp
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div style={{ 
                maxWidth: "1100px", 
                margin: "0 auto", 
                paddingTop: "24px", 
                borderTop: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "20px"
            }}>
                <div style={{ display: "flex", gap: "24px", fontSize: "0.85rem", color: "rgba(255,255,255,0.5)" }}>
                    <span style={bottomLinkStyle} onMouseEnter={e=>e.target.style.color="#fff"} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.5)"}>Privacy</span>
                    <span style={bottomLinkStyle} onMouseEnter={e=>e.target.style.color="#fff"} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.5)"}>Terms</span>
                    <span style={bottomLinkStyle} onMouseEnter={e=>e.target.style.color="#fff"} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.5)"}>Security</span>
                </div>
                <p style={{ margin: 0, fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
                    © {new Date().getFullYear()} CineFlix Inc.
                </p>
            </div>
        </footer>
    );
};

// Styles
const linkStyle = {
    color: "rgba(255,255,255,0.6)",
    textDecoration: "none",
    fontSize: "0.95rem",
    transition: "color 0.2s ease, transform 0.2s ease",
    width: "fit-content",
    display: "inline-block"
};

const bottomLinkStyle = {
    cursor: "pointer", 
    transition: "color 0.2s ease"
};

const socialBtnStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
    backgroundColor: "transparent",
    padding: "8px 16px",
    borderRadius: "8px",
    color: "rgba(255,255,255,0.7)",
    fontSize: "0.85rem",
    fontWeight: "500",
    transition: "all 0.3s ease",
    border: "1px solid rgba(255,255,255,0.2)"
};

// Handlers
const handleHover = (e) => {
    e.target.style.color = "#fff";
    e.target.style.transform = "translateX(4px)";
};

const handleLeave = (e) => {
    e.target.style.color = "rgba(255,255,255,0.6)";
    e.target.style.transform = "translateX(0)";
};

const handleSocialHover = (e) => {
    e.currentTarget.style.color = "#fff";
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.8)";
    e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
};

const handleSocialLeave = (e) => {
    e.currentTarget.style.color = "rgba(255,255,255,0.7)";
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
    e.currentTarget.style.backgroundColor = "transparent";
};

export default Footer;