function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                </svg>
            </div>

            <div className="navbar-text">
                <span className="navbar-title">Resume Assistant</span>
                <span className="navbar-sub">Ask anything about my background</span>
            </div>

            <div className="navbar-status" title="Online" />
        </nav>
    );
}

export default Navbar;