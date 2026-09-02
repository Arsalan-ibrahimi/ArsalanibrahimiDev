import React, { useState } from "react";
import { Link } from "react-router-dom";

/**
 * EaseNavbar
 * A two-tier e-commerce navigation bar:
 *  - Top row: social icons, country/currency selector, logo, cart, account
 *  - Bottom row: category links + search field
 *
 * Pure inline styles, no external UI libraries, no Tailwind.
 */

const styles = {
  wrapper: {
    fontFamily:
      "'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif",
    width: "100%",
    backgroundColor: "#ffffff",
    
    borderRadius: "5px"
    
  },

  // ---- Top row ----
  topRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 40px",
    borderBottom: "1px solid #eeeeee",
    flexWrap: "wrap",
    gap: "12px",
  },
  topLeft: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    flex: "1 1 0",
    minWidth: "160px",
  },
  socialIcons: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  iconButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "22px",
    height: "22px",
    color: "#1a1a1a",
    cursor: "pointer",
  },
  divider: {
    width: "1px",
    height: "18px",
    backgroundColor: "#dddddd",
  },
  countrySelect: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    color: "#444444",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  logo: {
    flex: "1 1 0",
    textAlign: "center",
    fontSize: "26px",
    letterSpacing: "0.5px",
    fontWeight: 400,
    color: "#1a1a1a",
    margin: 0,
    fontFamily: "Georgia, 'Times New Roman', serif",
  },
  topRight: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "22px",
    flex: "1 1 0",
    minWidth: "160px",
  },
  cartButton: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12px",
    letterSpacing: "1px",
    fontWeight: 600,
    color: "#1a1a1a",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },
  accountIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "22px",
    height: "22px",
    color: "#1a1a1a",
    cursor: "pointer",
  },

  // ---- Bottom row ----
  bottomRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 40px",
    flexWrap: "wrap",
    gap: "16px",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "32px",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  navLink: {
    fontSize: "14px",
    color: "#1a1a1a",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  searchWrapper: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #dddddd",
    borderRadius: "3px",
    padding: "8px 14px",
    minWidth: "220px",
    flex: "0 1 260px",
  },
  searchInput: {
    border: "none",
    outline: "none",
    fontSize: "13px",
    color: "#333333",
    flex: 1,
    background: "transparent",
  },
  searchIcon: {
    color: "#999999",
    marginLeft: "10px",
    display: "flex",
    alignItems: "center",
  },
};

const NAV_LINKS = ["Men", "Women", "Kids", "Accessories", "Brands"];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M13.5 21v-8.1h2.72l.41-3.16h-3.13V7.75c0-.92.25-1.54 1.57-1.54h1.68V3.39C15.98 3.27 15.03 3.2 14.02 3.2c-2.9 0-4.89 1.77-4.89 5.02v2.72H6.4v3.16h2.73V21h4.37z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M22 5.9c-.68.3-1.4.5-2.15.6.77-.46 1.36-1.2 1.64-2.07-.72.43-1.52.74-2.37.9A3.72 3.72 0 0 0 16.1 4c-2.06 0-3.73 1.68-3.73 3.75 0 .3.03.58.1.85-3.1-.16-5.85-1.64-7.69-3.9-.32.56-.5 1.2-.5 1.9 0 1.3.66 2.44 1.66 3.11-.61-.02-1.19-.19-1.7-.47v.05c0 1.81 1.28 3.32 2.98 3.66-.31.09-.64.13-.98.13-.24 0-.47-.02-.7-.07.47 1.48 1.85 2.56 3.48 2.59A7.47 7.47 0 0 1 3 17.54 10.53 10.53 0 0 0 8.7 19.2c6.85 0 10.6-5.68 10.6-10.6l-.01-.48c.73-.53 1.36-1.19 1.86-1.94-.66.3-1.38.5-2.14.59z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M6.94 8.5H3.56V20.4h3.38V8.5zM5.25 3.6a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 20.4h-3.37v-5.78c0-1.38-.03-3.15-1.92-3.15-1.92 0-2.22 1.5-2.22 3.05v5.88H9.56V8.5h3.24v1.63h.05c.45-.85 1.55-1.75 3.2-1.75 3.42 0 4.06 2.25 4.06 5.18v6.84z" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 6h15l-1.5 9h-12z" />
      <path d="M6 6l-1-3H2" />
      <circle cx="9" cy="20" r="1" fill="currentColor" stroke="none" />
      <circle cx="18" cy="20" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.6-3.5 5-5 7.5-5s5.9 1.5 7.5 5" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

export default function EaseNavbar() {
  const [search, setSearch] = useState("");

  return (
    <nav style={styles.wrapper}>
      {/* Top row */}
      <div style={styles.topRow}>
        <div style={styles.topLeft}>
          <div style={styles.socialIcons}>
            <span style={styles.iconButton} aria-label="Facebook">
              <FacebookIcon />
            </span>
            <span style={styles.iconButton} aria-label="Twitter">
              <TwitterIcon />
            </span>
            <span style={styles.iconButton} aria-label="LinkedIn">
              <LinkedInIcon />
            </span>
          </div>
          <div style={styles.divider} />
          <div style={styles.countrySelect}>
            <span>Uzbekistan/USD</span>
            <ChevronDown />
          </div>
        </div>

        <h1 style={styles.logo}>Arsalan Ibrahimi</h1>

        <div style={styles.topRight}>
          <button style={styles.cartButton}>
            CART <ChevronDown />
          </button>
          <span style={styles.accountIcon} aria-label="Account">
            <UserIcon />
          </span>
        </div>
      </div>

      {/* Bottom row */}
      <div style={styles.bottomRow}>
        <ul style={styles.navLinks}>
          <li style={styles.navLink}>
             <Link  to="/">Home</Link>
               
          </li>
          <li style={styles.navLink}>
             <Link  to="/about">About</Link>
          </li>
          <li style={styles.navLink}>
             <Link  to="/story">My Stories</Link>
          </li>
          <li style={styles.navLink}>
             <Link  to="/componentlibrary">Component Library</Link>
          </li>
           <li style={styles.navLink}>
             <Link  to="/services">Services</Link>
          </li>

         
        </ul>



        <div style={styles.searchWrapper}>
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
          <span style={styles.searchIcon}>
            <SearchIcon />
          </span>
        </div>
      </div>
    </nav>
  );
}