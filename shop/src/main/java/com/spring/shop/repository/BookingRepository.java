package com.spring.shop.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.spring.shop.model.Booking;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
}