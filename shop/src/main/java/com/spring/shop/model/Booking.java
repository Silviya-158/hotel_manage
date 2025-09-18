package com.spring.shop.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate checkin;
    private LocalDate checkout;
    private String room;
    private int nights;
    private double price;
    private String promo;

    // Default constructor
    public Booking() {}

    // Parameterized constructor
    public Booking(Long id, LocalDate checkin, LocalDate checkout, String room, int nights, double price, String promo) {
        this.id = id;
        this.checkin = checkin;
        this.checkout = checkout;
        this.room = room;
        this.nights = nights;
        this.price = price;
        this.promo = promo;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDate getCheckin() { return checkin; }
    public void setCheckin(LocalDate checkin) { this.checkin = checkin; }

    public LocalDate getCheckout() { return checkout; }
    public void setCheckout(LocalDate checkout) { this.checkout = checkout; }

    public String getRoom() { return room; }
    public void setRoom(String room) { this.room = room; }

    public int getNights() { return nights; }
    public void setNights(int nights) { this.nights = nights; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    public String getPromo() { return promo; }
    public void setPromo(String promo) { this.promo = promo; }
}