import React from "react";

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f8fafc",
    color: "#0f172a",
    lineHeight: 1.6,
    width: "100vw",
  },
  header: {
    backgroundColor: "#0ea5e9",
    color: "#fff",
    padding: "1rem 2rem",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  navLink: {
    color: "#fff",
    textDecoration: "none",
    marginLeft: "1rem",
    fontWeight: "bold",
  },
  section: {
    padding: "3rem 2rem",
    maxWidth: "1100px",
    margin: "auto",
  },
  h2: {
    textAlign: "center",
    fontSize: "2rem",
    marginBottom: "2rem",
  },
  roomsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    overflow: "hidden",
    transition: "transform 0.3s",
    cursor: "pointer",
  },
  cardImg: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  cardContent: {
    padding: "1rem",
  },
  cardTitle: {
    marginBottom: "0.5rem",
    fontWeight: "bold",
  },
  cardText: {
    fontSize: "0.9rem",
  },
  bookingLink: {
    textAlign: "center",
    marginTop: "2rem",
  },
  bookingButton: {
    textDecoration: "none",
    backgroundColor: "#0ea5e9",
    color: "#fff",
    padding: "0.8rem 1.5rem",
    borderRadius: "8px",
    transition: "background 0.3s",
  },
  footer: {
    backgroundColor: "#0f172a",
    color: "#fff",
    textAlign: "center",
    padding: "1.5rem",
    marginTop: "3rem",
  },
};

export default function Rooms() {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <div className="logo">Lee Falls Mansion</div>
          <div>
            <a href="home" style={styles.navLink}>Home</a>
            <a href="dining" style={styles.navLink}>Dining</a>
            <a href="amb" style={styles.navLink}>Amenities</a>
            <a href="booking" style={styles.navLink}>Book Now</a>
          </div>
        </nav>
      </header>

      <section style={styles.section}>
        <h2 style={styles.h2}>Our Rooms</h2>
        <div style={styles.roomsGrid}>

          {/* King Stay */}
          <div
            style={styles.card}
            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            <img
              src="https://gos3.ibcdn.com/95343ecf-b199-47fc-b087-c172923cab96.jpg"
              alt="King Stay"
              style={styles.cardImg}
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>King Stay</h3>
              <p style={styles.cardText}>King 1 – $5000 per night. “Living like royalty, even in just one room 👑✨”</p>
            </div>
          </div>

          {/* Queen Stay */}
          <div
            style={styles.card}
            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            <img
              src="https://r1imghtlak.mmtcdn.com/19f33615-b810-4a4c-a0a1-48d802101175.jpg"
              alt="Queen Stay"
              style={styles.cardImg}
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>Queen Stay</h3>
              <p style={styles.cardText}>Queen Stay – ₹4,000 per night. “Where elegance meets comfort 💕👑”</p>
            </div>
          </div>

          {/* King 2 Stay */}
          <div
            style={styles.card}
            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa2WcQ-r8myVGrFIUcA3vBneQ0_n1LQiUs8Q&s"
              alt="King 2 Stay"
              style={styles.cardImg}
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>King 2 Stay</h3>
              <p style={styles.cardText}>King 2 – $2000 per night. “A luxurious retreat fit for royalty 👑✨”</p>
            </div>
          </div>

          {/* Queen 2 Stay */}
          <div
            style={styles.card}
            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            <img
              src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/577362813.jpg?k=3e6ac1e18218e7f40238bdf02ce050b24f2c0edc5d919739abfd27089a41047c&o=&hp=1"
              alt="Queen 2 Stay"
              style={styles.cardImg}
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>Queen 2 Stay</h3>
              <p style={styles.cardText}>Queen 2 – ₹1,000 per night. “Experience elegance and comfort in every corner 💕👑”</p>
            </div>
          </div>

        </div>

        <div style={styles.bookingLink}>
          <a
            href="booking.html"
            style={styles.bookingButton}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#0284c7"}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#0ea5e9"}
          >
            Book Your Stay
          </a>
        </div>
      </section>

      <footer style={styles.footer}>
        &copy; Lee Falls Mansion.
      </footer>
    </div>
  );
}