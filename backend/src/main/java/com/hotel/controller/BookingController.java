package com.hotel.controller;

import com.hotel.model.Booking;
import com.hotel.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*") // For development, allow all origins
public class BookingController {
    @Autowired
    private BookingService service;

    @GetMapping
    public List<Booking> getAll() {
        return service.getAllBookings();
    }

    @PostMapping
    public Booking create(@RequestBody Booking booking) {
        return service.saveBooking(booking);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getById(@PathVariable Long id) {
        return service.getBookingById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Booking> update(@PathVariable Long id, @RequestBody Booking details) {
        try {
            return ResponseEntity.ok(service.updateBooking(id, details));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteBooking(id);
        return ResponseEntity.ok().build();
    }
}
