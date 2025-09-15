import React from 'react';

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
    zIndex: 1000,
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
  dining: {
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
  cardHover: {
    transform: 'translateY(-5px)',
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

const Dining = () => {
  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <div className="logo">Lee Falls Mansion</div>
          <div style={styles.navLinks}>
            <a style={styles.navLink} href="/">Home</a>
            <a style={styles.navLink} href="/rooms">Rooms</a>
            <a style={styles.navLink} href="/amb">Amenities</a>
            <a style={styles.navLink} href="/booking">Book Now</a>
          </div>
        </nav>
      </header>

      <section style={styles.section}>
        <h2 style={styles.h2}>Dining Experience</h2>
        <div style={styles.dining}>
          <div style={styles.card}>
            <img
              style={styles.cardImage}
              src="https://q-xx.bstatic.com/xdata/images/hotel/max500/469788239.jpg?k=86c2f530b1d9c682cc4f42a99a8960636087d11b5d86dbeac4389c68f087a322&o="
              alt="Casual & Fun"
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}>Casual & Fun</h3>
              <p style={styles.cardText}>
                	“Where every meal feels like a celebration 🍽️✨”
              </p>
            </div>
          </div>

          <div style={styles.card}>
            <img
              style={styles.cardImage}
              src="https://r1imghtlak.mmtcdn.com/023fefc1-5f20-476b-a640-b6f78d6dfc33.jpg"
              alt=" Luxurious"
            />
            <div style={styles.cardContent}>
              <h3 style={styles.cardTitle}> Luxurious</h3>
              <p style={styles.cardText}>
                “Indulge in sophistication and unmatched luxury 🛌✨”
                

                

              </p>
            </div>
          </div>
        </div>

        <div style={styles.bookingLink}>
          <a style={styles.bookingButton} href="/booking">Book Your Stay</a>
        </div>
      </section>

      <footer style={styles.footer}>
        &copy; Lee Falls Mansion. 
      </footer>
    </div>
  );
};

export default Dining;