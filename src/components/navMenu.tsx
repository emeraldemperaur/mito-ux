import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import '../styles/main.scss';
import BlobLogo from './DripLogo';

const NavigationMenu = ({ isDarkMode, toggleTheme }: { isDarkMode?: boolean, toggleTheme?: () => void }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        if (!isMenuOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isMenuOpen]);

    const closeMenu = () => setIsMenuOpen(false);

    const handleMobileThemeToggle = () => {
        toggleTheme?.();
        closeMenu();
    };

    return (
        <div className='header-menu'>
            <nav>
                <div className="wrapper">
                    <div className="logo">
                        <NavLink to="/" onClick={closeMenu}>
                            <BlobLogo width="60px" height="60px" color="#000000" />
                            <span className='logo-mito-text'>Mito</span> <span className='logo-ui-text'>UI</span>
                        </NavLink>
                    </div>
                    <input
                        type="radio"
                        name="slider"
                        id="menu-btn"
                        checked={isMenuOpen}
                        onChange={() => setIsMenuOpen(true)}
                    />
                    <input
                        type="radio"
                        name="slider"
                        id="close-btn"
                        checked={!isMenuOpen}
                        onChange={closeMenu}
                    />

                    {/* Tap-outside backdrop overlay when mobile drawer is open */}
                    <div
                        aria-hidden="true"
                        onClick={closeMenu}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            background: 'rgba(0, 0, 0, 0.45)',
                            backdropFilter: 'blur(2px)',
                            zIndex: 50,
                            opacity: isMenuOpen ? 1 : 0,
                            pointerEvents: isMenuOpen ? 'auto' : 'none',
                            transition: 'opacity 0.25s ease',
                        }}
                    />

                    <ul className="nav-links">
                        <label
                            htmlFor="close-btn"
                            className="btn close-btn"
                            aria-label="Close navigation menu"
                        >
                            <i className="fas fa-times"></i>
                        </label>
                        <li><NavLink onClick={closeMenu} style={({ isActive }) => isActive ? {background:'#000000', color: '#ffffff'} : {}} to="documentation">Documentation</NavLink></li>
                        <li><NavLink onClick={closeMenu} style={({ isActive }) => isActive ? {background:'#000000', color: '#ffffff'} : {}} to="components">Components</NavLink></li>
                        <li><NavLink onClick={closeMenu} style={({ isActive }) => isActive ? {background:'#000000', color: '#ffffff'} : {}} to="mito-mcp">Mito MCP</NavLink></li>
                        <li><NavLink onClick={closeMenu} style={({ isActive }) => isActive ? {background:'#000000', color: '#ffffff'} : {}} to="raison-detre">Raison D'être</NavLink></li>
                        <li><NavLink onClick={closeMenu} style={({ isActive }) => isActive ? {background:'#000000', color: '#ffffff'} : {}} to="learn">Learn</NavLink></li>
                        <li>
                            <a
                                href='https://www.github.com/emeraldemperaur/mito-ux'
                                target='_blank'
                                rel="noopener noreferrer"
                                className="desktop-item"
                                aria-label="GitHub repository"
                            >
                                <i className="header-menu-icon fa-brands fa-github"></i>
                            </a>
                            <a
                                href='https://www.github.com/emeraldemperaur/mito-ux'
                                target='_blank'
                                rel="noopener noreferrer"
                                className="mobile-item"
                                onClick={closeMenu}
                            >
                                <i className="fa-brands fa-github" style={{ marginRight: '12px' }}></i>
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a
                                onClick={toggleTheme}
                                className="desktop-item"
                                style={{ cursor: 'pointer' }}
                                role="button"
                                aria-label="Toggle color theme"
                            >
                                <i className={`header-menu-icon fa-regular ${isDarkMode ? 'fa-lightbulb' : 'fa-moon'}`}></i>
                            </a>
                            <a
                                onClick={handleMobileThemeToggle}
                                className="mobile-item"
                                role="button"
                            >
                                <i
                                    className={`fa-regular ${isDarkMode ? 'fa-lightbulb' : 'fa-moon'}`}
                                    style={{ marginRight: '12px' }}
                                ></i>
                                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                            </a>
                        </li>
                    </ul>
                    {!isMenuOpen && (
                        <label
                            htmlFor="menu-btn"
                            className="btn menu-btn"
                            aria-label="Open navigation menu"
                        >
                            <i className="mobile-menu-icon fas fa-bars"></i>
                        </label>
                    )}
                </div>
            </nav>
        </div>
    );
};

export default NavigationMenu;