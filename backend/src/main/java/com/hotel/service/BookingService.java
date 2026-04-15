package com.hotel.service;

import com.hotel.model.Booking;
import com.hotel.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {
    @Autowired
    private BookingRepository repository;

    public List<Booking> getAllBookings() {
        return repository.findAll();
    }

    public Optional<Booking> getBookingById(Long id) {
        return repository.findById(id);
    }

    public Booking saveBooking(Booking booking) {
        return repository.save(booking);
    }

    public void deleteBooking(Long id) {
        repository.deleteById(id);
    }

    public Booking updateBooking(Long id, Booking bookingDetails) {
        Booking booking = repository.findById(id).orElseThrow();
        booking.setFromDate(bookingDetails.getFromDate());
        booking.setToDate(bookingDetails.getToDate());
        booking.setEmail(bookingDetails.getEmail());
        booking.setMobileNumber(bookingDetails.getMobileNumber());
        return repository.save(booking);
    }
}
