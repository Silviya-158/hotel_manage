import React, { useState, useEffect } from 'react';
import axios from 'axios';

const styles = {
  root: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f8fafc',
    color: '#0f172a',
    lineHeight: 1.6,
    width: '100vw',
    minHeight: '100vh',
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
    maxWidth: '600px',
    margin: 'auto',
  },
  h2: {
    textAlign: 'center',
    fontSize: '2rem',
    marginBottom: '2rem',
  },
  bookingForm: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
    marginBottom: '3rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.3rem',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '0.7rem',
    marginBottom: '1rem',
    border: '1px solid #ccc',
    borderRadius: '8px',
  },
  select: {
    width: '100%',
    padding: '0.7rem',
    marginBottom: '1rem',
    border: '1px solid #ccc',
    borderRadius: '8px',
  },
  button: {
    backgroundColor: '#0ea5e9',
    color: '#fff',
    border: 'none',
    padding: '0.8rem 1.5rem',
    fontSize: '1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
  total: {
    fontWeight: 'bold',
    marginTop: '1rem',
  },
  historyBox: {
    backgroundColor: '#fff',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  historyItem: {
    borderBottom: '1px solid #ddd',
    padding: '0.7rem 0',
  },
  footer: {
    backgroundColor: '#0f172a',
    color: '#fff',
    textAlign: 'center',
    padding: '1.5rem',
    marginTop: '3rem',
  },
};

const Booking = () => {
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [roomRate, setRoomRate] = useState('5000');
  const [promo, setPromo] = useState('');
  const [total, setTotal] = useState('');
  const [history, setHistory] = useState([]);

  // Fetch booking history on page load
  useEffect(() => {
    axios.get('http://localhost:8089/api/bookings')
      .then((res) => setHistory(res.data))
      .catch((err) => console.error('Error fetching bookings:', err));
  }, []);

  const handleBooking = async (e) => {
    e.preventDefault();

    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);

    if (checkoutDate <= checkinDate) {
      alert('Check-out date must be after check-in date.');
      return;
    }

    const days = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
    let totalPrice = parseInt(roomRate) * days;

    if (promo.trim().toUpperCase() === 'FALLS10') {
      totalPrice *= 0.9;
    }

    const bookingData = {
      checkin,
      checkout,
      room: roomRate === '5000' ? 'King Stay' : 'Queen Stay',
      nights: days,
      price: totalPrice,
      promo: promo || null,
    };

    try {
      const response = await axios.post('http://localhost:8089/api/bookings', bookingData);
      setHistory((prev) => [...prev, response.data]);
      setTotal(`Total Price: ₹${totalPrice.toLocaleString()} for ${days} night(s)`);

      // Reset form
      setCheckin('');
      setCheckout('');
      setRoomRate('5000');
      setPromo('');
    } catch (error) {
      console.error('Error saving booking:', error);
      alert('Failed to save booking. Please try again.');
    }
  };

  return (
    <div style={styles.root}>
      <header style={styles.header}>
        <nav style={styles.nav}>
          <div className="logo">Lee Falls Mansion</div>
          <div style={styles.navLinks}>
            <a style={styles.navLink} href="/">Home</a>
            <a style={styles.navLink} href="/rooms">Rooms</a>
            <a style={styles.navLink} href="/dining">Dining</a>
            <a style={styles.navLink} href="/amenities">Amenities</a>
          </div>
        </nav>
      </header>

      <section style={styles.section}>
        <h2 style={styles.h2}>Book Your Stay</h2>
        <form style={styles.bookingForm} onSubmit={handleBooking}>
          <label style={styles.label} htmlFor="checkin">Check-in Date</label>
          <input
            style={styles.input}
            type="date"
            id="checkin"
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
            required
          />

          <label style={styles.label} htmlFor="checkout">Check-out Date</label>
          <input
            style={styles.input}
            type="date"
            id="checkout"
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            required
          />

          <label style={styles.label} htmlFor="room">Select Room</label>
          <select
            style={styles.select}
            id="room"
            value={roomRate}
            onChange={(e) => setRoomRate(e.target.value)}
            required
          >
            <option value="2000">King 1 – ₹2,000/night</option>
            <option value="1000">Queen 2 – ₹1,000/night</option>
          </select>

          <label style={styles.label} htmlFor="promo">Promo Code (optional)</label>
          <input
            style={styles.input}
            type="text"
            id="promo"
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
            placeholder="Enter promo code"
          />

          <button
            style={styles.button}
            type="submit"
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#0284c7')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#0ea5e9')}
          >
            Book Now
          </button>

          {total && <p style={styles.total}>{total}</p>}
        </form>

        <div style={styles.historyBox}>
          <h3>Booking History</h3>
          {history.length === 0 ? (
            <p>No bookings yet.</p>
          ) : (
            history.map((b, i) => (
              <div key={i} style={styles.historyItem}>
                <p><strong>{b.room}</strong> ({b.nights} night(s))</p>
                <p>Check-in: {b.checkin} | Check-out: {b.checkout}</p>
                <p>Total: ₹{b.price.toLocaleString()}</p>
              </div>
            ))
          )}
        </div>
      </section>

      <footer style={styles.footer}>
        &copy; 2025 Le Falls Mansion. All rights reserved.
      </footer>
    </div>
  );
};

export default Booking;