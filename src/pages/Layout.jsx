import Footer from "../components/footer";
import Navebare from "../components/Navebare";
import { Outlet, useLocation } from "react-router";
import { AnimatePresence, motion } from "framer-motion";

/* ── Page transition variant ── */
const pageVariants = {
    initial: { opacity: 0, y: 24, scale: 0.99 },
    animate: { opacity: 1, y: 0,  scale: 1,    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit:    { opacity: 0, y: -12, scale: 0.99, transition: { duration: 0.3,  ease: "easeIn" } },
};

const Layout = () => {
    const location = useLocation();

    return (
        <div className="animated-bg" style={{ minHeight: "100vh", position: "relative" }}>
            {/* Cinematic overlay */}
            <div style={{
                position: "fixed",
                top: 0, left: 0, width: "100%", height: "100%",
                background: "radial-gradient(circle at 50% 0%, rgba(229,9,20,0.12) 0%, transparent 55%), linear-gradient(0deg, rgba(20,20,20,0.95) 0%, rgba(20,20,20,0.3) 100%)",
                pointerEvents: "none", zIndex: 0
            }} />

            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
                <Navebare />
                <main style={{ flex: 1 }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default Layout;