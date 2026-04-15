package com.hotel.service;

import com.hotel.model.Contact;
import com.hotel.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactService {
    @Autowired
    private ContactRepository repository;

    public List<Contact> getAllInquiries() {
        return repository.findAll();
    }

    public Contact saveInquiry(Contact contact) {
        return repository.save(contact);
    }
}
