package com.hotel.controller;

import com.hotel.model.Contact;
import com.hotel.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contacts")
@CrossOrigin(origins = "*")
public class ContactController {
    @Autowired
    private ContactService service;

    @GetMapping
    public List<Contact> getAll() {
        return service.getAllInquiries();
    }

    @PostMapping
    public Contact create(@RequestBody Contact contact) {
        return service.saveInquiry(contact);
    }
}
