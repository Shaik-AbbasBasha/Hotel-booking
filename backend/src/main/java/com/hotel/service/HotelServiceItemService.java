package com.hotel.service;

import com.hotel.model.HotelServiceItem;
import com.hotel.repository.HotelServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HotelServiceItemService {
    @Autowired
    private HotelServiceRepository repository;

    public List<HotelServiceItem> getAllServices() {
        return repository.findAll();
    }

    public Optional<HotelServiceItem> getServiceById(Long id) {
        return repository.findById(id);
    }

    public HotelServiceItem saveService(HotelServiceItem item) {
        return repository.save(item);
    }

    public void deleteService(Long id) {
        repository.deleteById(id);
    }

    public HotelServiceItem updateService(Long id, HotelServiceItem details) {
        HotelServiceItem item = repository.findById(id).orElseThrow();
        item.setName(details.getName());
        item.setDescription(details.getDescription());
        item.setPrice(details.getPrice());
        return repository.save(item);
    }
}
