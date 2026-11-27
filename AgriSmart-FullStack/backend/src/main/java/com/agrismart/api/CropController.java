package com.agrismart.api;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.data.domain.Sort;
import java.util.List;
@RestController @RequestMapping("/api/crops") public class CropController {
 private final CropRepository repo;
 public CropController(CropRepository repo){this.repo=repo;}
 @GetMapping public List<Crop> all(){return repo.findAll(Sort.by(Sort.Direction.DESC,"id"));}
 @GetMapping("/{id}") public Crop one(@PathVariable Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Crop create(@Valid @RequestBody Crop crop){crop.id=null;return repo.save(crop);}
 @PutMapping("/{id}") public Crop update(@PathVariable Long id,@Valid @RequestBody Crop crop){one(id);crop.id=id;return repo.save(crop);}
 @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){repo.delete(one(id));}
}
