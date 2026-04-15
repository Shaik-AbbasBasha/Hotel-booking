package com.hotel.repository;

import com.hotel.model.HotelServiceItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HotelServiceRepository extends JpaRepository<HotelServiceItem, Long> {
}
