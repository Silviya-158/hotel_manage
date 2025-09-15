import React from "react";

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f8fafc",
    color: "#0f172a",
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "#0ea5e9",
    color: "#fff",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  navLink: {
    color: "#fff",
    textDecoration: "none",
    marginLeft: "1rem",
    fontWeight: "bold",
  },
  hero: {
    flex: 1, // take remaining space
    background: "linear-gradient(to right, rgba(14,165,233,0.8), rgba(22,163,74,0.7)), url('https://source.unsplash.com/1600x900/?hotel,resort') center/cover no-repeat",
    color: "#fff",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  heroH1: {
    fontSize: "3rem",
    marginBottom: "1rem",
  },
  heroP: {
    fontSize: "1.2rem",
    marginBottom: "1.5rem",
  },
  heroButton: {
    backgroundColor: "#16a34a",
    color: "#fff",
    border: "none",
    padding: "0.8rem 1.5rem",
    fontSize: "1rem",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background 0.3s",
  },
  footer: {
    backgroundColor: "#0f172a",
    color: "#fff",
    textAlign: "center",
    padding: "1.5rem",
  },
};

export default function Home() {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div className="logo">Le Falls Mansion</div>
        <nav>
          <a href="Rooms" style={styles.navLink}>Rooms</a>
          <a href="dining" style={styles.navLink}>Dining</a>
          <a href="amb" style={styles.navLink}>Amenities</a>
          <a href="booking" style={styles.navLink}>Book Now</a>
        </nav>
      </header>

      <section style={styles.hero}>
        <h1 style={styles.heroH1}>Stay where the falls meet luxury</h1>
        <p style={styles.heroP}>Embraced by the cascades, where timeless charm blends with contemporary comfort.”
</p>
        <button
          style={styles.heroButton}
          onClick={() => window.location.href = "rooms.html#booking"}
          onMouseOver={(e) => e.target.style.backgroundColor = "#128038"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#16a34a"}
        >
          Book Your Stay
        </button>
      </section>

      <footer style={styles.footer}>
        &copy;  Lee Falls Mansion.
      </footer>
    </div>
  );
}