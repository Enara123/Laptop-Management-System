package com.example.laptopissuance.controller;

import com.example.laptopissuance.data.LaptopIssuance;
import com.example.laptopissuance.service.LaptopIssuanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
public class LaptopIssuanceController {
    @Autowired
    private final LaptopIssuanceService laptopIssuanceService;

    public LaptopIssuanceController(LaptopIssuanceService laptopIssuanceService) {
        this.laptopIssuanceService = laptopIssuanceService;
    }

    @GetMapping(path = "/health")
    public Map<String, String> health() {
        Map<String, String> status = new HashMap<>();
        status.put("status", "ok");
        status.put("service", "laptop-issuance");
        return status;
    }

    @PostMapping(path = "/allocations")
    public LaptopIssuance issueLaptop(@RequestBody LaptopIssuance laptopIssuance){
        return laptopIssuanceService.issueLaptop(laptopIssuance);
    }

    @GetMapping(path = "/allocations")
    public List<LaptopIssuance> getUnreturnedAllocations(){
        return laptopIssuanceService.getUnreturnedAllocations();
    }


    @PutMapping(path = "/allocations")
    public LaptopIssuance updateLaptopStatusByLapCode(@RequestBody LaptopIssuance laptopIssuance){
        laptopIssuance.setIssueId(laptopIssuanceService.getLaptopIssuanceByLapCode(laptopIssuance.getLaptopCode()).getIssueId());
        laptopIssuance.setIssuedTo(laptopIssuanceService.getLaptopIssuanceByLapCode(laptopIssuance.getLaptopCode()).getIssuedTo());
        return laptopIssuanceService.updateLaptopReturn(laptopIssuance);
    }



}
