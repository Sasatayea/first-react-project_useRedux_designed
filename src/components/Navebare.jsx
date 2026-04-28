import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { changeLaguagee } from '../redux/slices/language';

/* ── Nav links config ── */
const NAV_LINKS = [
    { label: "home", to: "/", icon: "" },
    { label: "add_movie", to: "/addMovie", icon: "➕" },
    { label: "register", to: "/register", icon: "👤" },
    { label: "login", to: "/login", icon: "🔑" },
    { label: "about", to: "/about", icon: "" },
];

const Navebare = () => {
    const counterValue = useSelector((state) => state.counter.counter);
    const location = useLocation();
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);
    const lastScrollY = useRef(0);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });


    const dispatch = useDispatch()
    const { t, i18n } = useTranslation()
    // const lan = useSelector(state => state.language.language)


    /* ── Scroll: hide on down, show on up; add shadow when past 20px ── */
    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            setHidden(y > lastScrollY.current && y > 80);
            setScrolled(y > 20);
            lastScrollY.current = y;
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /* ── Direction & Language Logic ── */
    useEffect(() => {
        const currentLang = i18n.language;
        document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = currentLang;
    }, [i18n.language]);

    /* ── Close mobile menu on route change ── */
    useEffect(() => { setMobileOpen(false); }, [location.pathname]);

    const isActive = (to) =>
        to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

    return (
        <motion.header
            animate={{ y: hidden ? "-110%" : "0%" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
                position: "sticky",
                top: 0,
                zIndex: 100,
                width: "100%",
                willChange: "transform",
            }}
        >
            {/* Scroll-progress bar */}
            <motion.div
                style={{
                    position: "absolute",
                    top: 0, left: 0,
                    height: "2px",
                    background: "linear-gradient(90deg, var(--accent), #ff6b6b)",
                    zIndex: 10,
                    transformOrigin: "left",
                    scaleX,
                }}
                id="scroll-progress-bar"
            />

            {/* Glass shell */}
            <div style={{
                background: scrolled
                    ? "rgba(8,8,8,0.88)"
                    : "rgba(8,8,8,0.55)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                borderBottom: scrolled
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid transparent",
                boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.4)" : "none",
                transition: "background 0.4s, box-shadow 0.4s, border-color 0.4s",
            }}>
                <div style={{
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "0 24px",
                    height: "64px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "24px",
                }}>

                    {/* ── Brand ── */}
                    <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }} style={{ flexShrink: 0 }}>
                        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}>
                            <motion.span
                                animate={{ textShadow: ["0 0 8px rgba(229,9,20,0)", "0 0 16px rgba(229,9,20,0.7)", "0 0 8px rgba(229,9,20,0)"] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                style={{ fontSize: "1.6rem", fontWeight: "900", color: "var(--accent)", letterSpacing: "1px" }}
                            >
                                CINE
                            </motion.span>
                            <span style={{ fontSize: "1.6rem", fontWeight: "900", color: "#fff", letterSpacing: "1px" }}>FLIX</span>
                            <span style={{
                                fontSize: "0.55rem", fontWeight: "800", letterSpacing: "2px",
                                color: "var(--accent)", background: "rgba(229,9,20,0.12)",
                                border: "1px solid rgba(229,9,20,0.3)", borderRadius: "4px",
                                padding: "2px 5px", marginLeft: "2px", alignSelf: "flex-start", marginTop: "6px"
                            }}>BETA</span>
                        </Link>
                    </motion.div>

                    {/* ── Desktop Nav ── */}
                    <nav style={{ display: "flex", alignItems: "center", gap: "4px", flex: 1, justifyContent: "center" }}>
                        <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                            {NAV_LINKS.map(({ label, to, icon }) => {
                                const active = isActive(to);
                                return (
                                    <motion.div key={to} whileHover={{ y: -1 }} whileTap={{ scale: 0.95 }} style={{ position: "relative" }}>
                                        <Link to={to} style={{
                                            textDecoration: "none",
                                            display: "flex", alignItems: "center", gap: "6px",
                                            padding: "8px 14px",
                                            borderRadius: "8px",
                                            color: active ? "#fff" : "rgba(255,255,255,0.65)",
                                            fontWeight: active ? "600" : "500",
                                            fontSize: "0.92rem",
                                            transition: "color 0.2s, background 0.2s",
                                            background: active ? "rgba(255,255,255,0.06)" : "transparent",
                                            position: "relative",
                                        }}
                                            onMouseEnter={e => { if (!active) { e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; } }}
                                            onMouseLeave={e => { if (!active) { e.currentTarget.style.color = "rgba(255,255,255,0.65)"; e.currentTarget.style.background = "transparent"; } }}
                                        >
                                            <span style={{ fontSize: "0.85rem" }}>{icon}</span>
                                            {t(label)}
                                            {/* Active underline */}
                                            {active && (
                                                <motion.div
                                                    layoutId="nav-underline"
                                                    style={{
                                                        position: "absolute",
                                                        bottom: "4px", left: "14px", right: "14px",
                                                        height: "2px",
                                                        background: "var(--accent)",
                                                        borderRadius: "2px",
                                                        boxShadow: "0 0 8px rgba(229,9,20,0.7)",
                                                    }}
                                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                                />
                                            )}
                                        </Link>
                                    </motion.div>
                                );
                            })}

                            {/* Watchlist */}
                            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.95 }} style={{ position: "relative" }}>
                                <Link to="/favPage" style={{
                                    textDecoration: "none",
                                    display: "flex", alignItems: "center", gap: "6px",
                                    padding: "8px 14px",
                                    borderRadius: "8px",
                                    color: isActive("/favPage") ? "#fff" : "rgba(255,255,255,0.65)",
                                    fontWeight: isActive("/favPage") ? "600" : "500",
                                    fontSize: "0.92rem",
                                    transition: "color 0.2s, background 0.2s",
                                    background: isActive("/favPage") ? "rgba(255,255,255,0.06)" : "transparent",
                                }}
                                    onMouseEnter={e => { if (!isActive("/favPage")) { e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; } }}
                                    onMouseLeave={e => { if (!isActive("/favPage")) { e.currentTarget.style.color = "rgba(255,255,255,0.65)"; e.currentTarget.style.background = "transparent"; } }}
                                >
                                    <span style={{ fontSize: "0.85rem" }}>❤️</span>
                                    {t("watchlist")}
                                    <motion.span
                                        key={counterValue}
                                        initial={{ scale: 1.6, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: "spring", stiffness: 500, damping: 22 }}
                                        style={{
                                            background: "var(--accent)",
                                            color: "#fff",
                                            borderRadius: "10px",
                                            padding: "1px 7px",
                                            fontSize: "0.72rem",
                                            fontWeight: "800",
                                            boxShadow: "0 0 10px rgba(229,9,20,0.55)",
                                            minWidth: "20px",
                                            textAlign: "center",
                                        }}
                                    >{counterValue}</motion.span>
                                    {isActive("/favPage") && (
                                        <motion.div
                                            layoutId="nav-underline"
                                            style={{ position: "absolute", bottom: "4px", left: "14px", right: "14px", height: "2px", background: "var(--accent)", borderRadius: "2px", boxShadow: "0 0 8px rgba(229,9,20,0.7)" }}
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            </motion.div>
                        </div>
                    </nav>



                    {/* ── Right: Search + Mobile Toggle ── */}
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
                        {/* Search bar */}
                        <motion.div
                            className="nav-search"
                            animate={{ width: searchFocused ? 220 : 170 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            style={{
                                display: "flex", alignItems: "center",
                                background: searchFocused ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.05)",
                                border: searchFocused ? "1px solid rgba(229,9,20,0.5)" : "1px solid rgba(255,255,255,0.1)",
                                borderRadius: "20px",
                                padding: "0 14px",
                                gap: "8px",
                                overflow: "hidden",
                                transition: "border-color 0.3s, background 0.3s",
                                boxShadow: searchFocused ? "0 0 12px rgba(229,9,20,0.2)" : "none",
                            }}
                        >
                            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", flexShrink: 0 }}>🔍</span>
                            <input
                                type="search"
                                placeholder={t("search_placeholder")}
                                onFocus={() => setSearchFocused(true)}
                                onBlur={() => setSearchFocused(false)}
                                style={{
                                    background: "transparent", border: "none", outline: "none",
                                    color: "#fff", fontSize: "0.87rem", padding: "8px 0",
                                    width: "100%",
                                    "::placeholder": { color: "rgba(255,255,255,0.35)" }
                                }}
                            />
                        </motion.div>

                        {/* Language Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(229,9,20,0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                                const nextLang = i18n.language === "en" ? "ar" : "en";
                                i18n.changeLanguage(nextLang);
                                dispatch(changeLaguagee(nextLang));
                            }}
                            style={{
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#fff",
                                fontSize: "0.85rem",
                                fontWeight: "700",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                transition: "all 0.3s ease",
                                textTransform: "uppercase",
                                letterSpacing: "1px"
                            }}
                        >
                            <span style={{ fontSize: "1rem" }}>🌐</span>
                            {i18n.language === "en" ? "AR" : "EN"}
                        </motion.button>

                        {/* Mobile hamburger */}
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setMobileOpen(o => !o)}
                            className="mobile-menu-btn"
                            style={{
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: "8px",
                                padding: "8px 10px",
                                cursor: "pointer",
                                display: "none",
                                flexDirection: "column",
                                gap: "4px",
                            }}
                            aria-label="Menu"
                        >
                            {[0, 1, 2].map(i => (
                                <motion.span
                                    key={i}
                                    animate={
                                        mobileOpen
                                            ? i === 1 ? { opacity: 0, scaleX: 0 }
                                                : i === 0 ? { rotate: 45, y: 8 }
                                                    : { rotate: -45, y: -8 }
                                            : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                                    }
                                    transition={{ duration: 0.25 }}
                                    style={{ display: "block", width: "18px", height: "2px", background: "#fff", borderRadius: "2px" }}
                                />
                            ))}
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* ── Mobile Dropdown Menu ── */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{
                            position: "absolute",
                            top: "64px",
                            left: 0,
                            right: 0,
                            background: "rgba(8,8,8,0.95)",
                            backdropFilter: "blur(25px)",
                            WebkitBackdropFilter: "blur(25px)",
                            borderBottom: "1px solid rgba(255,255,255,0.1)",
                            padding: "20px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                            zIndex: 99,
                        }}
                    >
                        {NAV_LINKS.map(({ label, to, icon }) => (
                            <motion.div key={to} whileTap={{ scale: 0.98 }}>
                                <Link to={to} style={{
                                    textDecoration: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "12px",
                                    padding: "12px 16px",
                                    borderRadius: "12px",
                                    color: isActive(to) ? "#fff" : "rgba(255,255,255,0.6)",
                                    background: isActive(to) ? "rgba(229,9,20,0.15)" : "transparent",
                                    fontWeight: isActive(to) ? "700" : "500",
                                    fontSize: "1rem",
                                    border: isActive(to) ? "1px solid rgba(229,9,20,0.3)" : "1px solid transparent",
                                }}>
                                    <span>{icon}</span> {t(label)}
                                </Link>
                            </motion.div>
                        ))}
                        <motion.div whileTap={{ scale: 0.98 }}>
                            <Link to="/favPage" style={{
                                textDecoration: "none",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                padding: "12px 16px",
                                borderRadius: "12px",
                                color: isActive("/favPage") ? "#fff" : "rgba(255,255,255,0.6)",
                                background: isActive("/favPage") ? "rgba(229,9,20,0.15)" : "transparent",
                                fontWeight: isActive("/favPage") ? "700" : "500",
                                fontSize: "1rem",
                                border: isActive("/favPage") ? "1px solid rgba(229,9,20,0.3)" : "1px solid transparent",
                            }}>
                                <span>❤️</span> {t("watchlist")} ({counterValue})
                            </Link>
                        </motion.div>
                        {/* Mobile Language Toggle */}
                        <motion.div whileTap={{ scale: 0.98 }}>
                            <button
                                onClick={() => {
                                    const nextLang = i18n.language === "en" ? "ar" : "en";
                                    i18n.changeLanguage(nextLang);
                                    dispatch(changeLaguagee(nextLang));
                                }}
                                style={{
                                    width: "100%",
                                    textAlign: "left",
                                    background: "rgba(255,255,255,0.05)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    borderRadius: "12px",
                                    padding: "12px 16px",
                                    color: "#fff",
                                    fontWeight: "600",
                                    fontSize: "1rem",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "12px",
                                    cursor: "pointer"
                                }}
                            >
                                <span>🌐</span> {i18n.language === "en" ? "Arabic" : "English"}
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>


            {/* Responsive styles */}
            <style>{`
                .desktop-nav { display: flex !important; }
                .mobile-menu-btn { display: none !important; }
                .nav-search { display: flex !important; }

                @media (max-width: 900px) {
                    .nav-search { display: none !important; }
                }
                @media (max-width: 768px) {
                    .desktop-nav { display: none !important; }
                    .mobile-menu-btn { display: flex !important; }
                    .nav-search { display: none !important; }
                }
                .search-input::placeholder { color: rgba(255,255,255,0.35); }
            `}</style>
        </motion.header>
    );
};

export default Navebare;