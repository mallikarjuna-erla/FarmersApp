package com.farmer.app;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
public class FarmerApplication {
    public static void main(String[] args) {
        SpringApplication.run(FarmerApplication.class, args);
    }
}

record Crop(Long id, String name, double area) {
}

@RestController
@RequestMapping("/api/crops")
@CrossOrigin(origins = "*")
class CropController {

    private final List<Crop> crops = new CopyOnWriteArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    @GetMapping
    public List<Crop> getCrops() {
        return crops;
    }

    @PostMapping
    public ResponseEntity<Crop> addCrop(@RequestBody Crop crop) {
        if (crop.name() == null || crop.name().isBlank() || crop.area() <= 0) {
            return ResponseEntity.badRequest().build();
        }
        Crop newCrop = new Crop(
                idGenerator.getAndIncrement(),
                crop.name().trim(),
                crop.area()
        );
        crops.add(newCrop);
        return ResponseEntity.status(HttpStatus.CREATED).body(newCrop);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCrop(@PathVariable Long id) {
        boolean removed = crops.removeIf(crop -> crop.id().equals(id));
        if (!removed) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Crop not found");
        }
        return ResponseEntity.ok("Crop deleted");
    }
}
