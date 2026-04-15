package com.hotel.controller;

import com.hotel.model.HotelServiceItem;
import com.hotel.service.HotelServiceItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "*")
public class HotelServiceController {
    @Autowired
    private HotelServiceItemService service;

    @GetMapping
    public List<HotelServiceItem> getAll() {
        return service.getAllServices();
    }

    @PostMapping
    public HotelServiceItem create(@RequestBody HotelServiceItem item) {
        return service.saveService(item);
    }

    @PutMapping("/{id}")
    public ResponseEntity<HotelServiceItem> update(@PathVariable Long id, @RequestBody HotelServiceItem details) {
        try {
            return ResponseEntity.ok(service.updateService(id, details));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteService(id);
        return ResponseEntity.ok().build();
    }
}
