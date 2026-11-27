package com.agrismart.api;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
@Entity public class Crop {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank @Size(max=120) @Column(nullable=false,length=120) public String name;
 @NotBlank @Size(max=160) @Column(nullable=false,length=160) public String location;
 @NotNull @DecimalMin("0.01") @Digits(integer=8,fraction=2) @Column(nullable=false,precision=10,scale=2) public BigDecimal area;
 public enum Status {SAIN,SURVEILLER,MALADE}
 @NotNull @Enumerated(EnumType.STRING) @Column(nullable=false) public Status status;
 @Size(max=2000) @Column(length=2000) public String notes;
}
