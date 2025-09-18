
import React,{ useState, useEffect } from 'react';

const styles = {
  root: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f8fafc',
    color: '#0f172a',
    lineHeight: 1.6,
    width: '100vw',
  },
  header: {
    backgroundColor: '#0ea5e9',
    color: '#fff',
    padding: '1rem 2rem',
    position: 'sticky',
    top: 0,
    zIndex: 1000,q
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navLinks: {
    display: 'flex',
    gap: '1rem',
  },
  navLink: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  section: {
    padding: '3rem 2rem',
    maxWidth: '1100px',
    margin: 'auto',
  },
  h2: {
    textAlign: 'center',
    fontSize: '2rem',
    marginBottom: '2rem',
  },
  amenities: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
    overflow: 'hidden',
    transition: 'transform 0.3s',
  },
  cardImage: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
  },
  cardContent: {
    padding: '1rem',
  },
  cardTitle: {
    marginBottom: '0.5rem',
  },
  cardText: {
    fontSize: '0.9rem',
  },
  bookingLink: {
    textAlign: 'center',
    marginTop: '2rem',
  },
  bookingButton: {
    textDecoration: 'none',
    backgroundColor: '#0ea5e9',
    color: '#fff',
    padding: '0.8rem 1.5rem',
    borderRadius: '8px',
    transition: 'background 0.3s',
  },
  footer: {
    backgroundColor: '#0f172a',
    color: '#fff',
    textAlign: 'center',
    padding: '1.5rem',
    marginTop: '3rem',
  },
};

const Amenities = () => {
  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <div className="logo">Lee Falls Mansion</div>
          <div style={styles.navLinks}>
            <a style={styles.navLink} href="/">Home</a>
            <a style={styles.navLink} href="/rooms">Rooms</a>
            <a style={styles.navLink} href="/dining">Dining</a>
            <a style={styles.navLink} href="/booking">Book Now</a>
          </div>
        </nav>
      </header>

      <section style={styles.section}>
        <h2 style={styles.h2}>Our Amenities</h2>
        <div style={styles.amenities}>
          <div style={styles.card}>
            <img
              style={styles.cardImage}
              src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/54/0c/79/manthra-bali-spa.jpg?w=500&h=500&s=1"
              alt="#Wellness”"
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}></h3>
              <p style={styles.cardText}>
                “Recharge your mind, body & soul ✨
               
              </p>
            </div>
          </div>

          <div style={styles.card}>
            <img
              style={styles.cardImage}
              src="https://r1imghtlak.mmtcdn.com/023fefc1-5f20-476b-a640-b6f78d6dfc33.jpg"
              alt="“Horizon Pool”"
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>“Horizon Pool”</h3>
              <p style={styles.cardText}>
                “Swim into the horizon 🌅💦
              </p>
            </div>
          </div>

          <div style={styles.card}>
            <img
              style={styles.cardImage}
              src="https://imgmediagumlet.lbb.in/media/2024/01/659fd3e78f0a2d5123e28b61_1704973287426.jpg"
              alt="Active Space"
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>FActive Space</h3>
              <p style={styles.cardText}>
                “Move, sweat, repeat 🔥
              </p>
            </div>
          </div>

          <div style={styles.card}>
            <img
              style={styles.cardImage}
              src="https://r1imghtlak.mmtcdn.com/6262aa8b-9034-4064-b2d4-a75c11a69d83.jpg"
              alt="Meeting Hub"
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>Meeting Hub</h3>
              <p style={styles.cardText}>
                “Where ideas meet action 💡 

              </p>
            </div>
          </div>
        </div>

        <div style={styles.bookingLink}>
          <a style={styles.bookingButton} href="/booking">Book Your Stay</a>
        </div>
      </section>

      <footer style={styles.footer}>
        &copy;  Lee Falls Mansion. 
      </footer>
    </div>
  );
};

export default Amenities;