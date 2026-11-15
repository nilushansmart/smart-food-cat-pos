package com.cateringpos.dto.request;

import jakarta.validation.constraints.Min;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemRequest {

    private Long menuItemId;

    private String itemName;

    private BigDecimal unitPrice;

    @Min(value = 1, message = "Quantity must be at least 1")
    @Builder.Default
    private Integer quantity = 1;

    private String specialNote;

    public OrderItemRequest(Long menuItemId, Integer quantity, String specialNote) {
        this.menuItemId = menuItemId;
        this.quantity = quantity;
        this.specialNote = specialNote;
    }
}

