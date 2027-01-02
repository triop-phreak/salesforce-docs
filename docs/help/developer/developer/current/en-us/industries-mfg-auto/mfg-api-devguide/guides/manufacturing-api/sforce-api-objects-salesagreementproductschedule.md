---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef91dd422d6d2ad170a45e8dfe3c25cd4160f9ca3b11d7975e9d08e0c41f8230
title: SalesAgreementProductSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-salesagreementproductschedule.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreementproductschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88f14de004f8d132178a533b6209766c86ff3b463176dcd1bf2a18dfe30a4113
products:
  - Manufacturing
---

# SalesAgreementProductSchedule

Represents the quantity or amount and the pricing information of a product or category for a particular schedule of the sales agreement. This object is available in API version 47.0 and later.

## Supported Calls

`describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), update()`

## Fields

### ActualAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Actual amount per product per schedule of a sales agreement.

### ActualCostAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The cost of manufacturing the actual quantity of a product.

### ActualMarginAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The difference between the sales price and cost price for the actual quantity of a product.

### ActualMarginPercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The difference between the sales price and cost price for the actual quantity of a product, expressed as a percentage of the sales price.

### ActualQuantity

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Actual quantity per product per schedule of a sales agreement.

### ActualQuantityValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The actual quantity of a product for a specific schedule in a sales agreement. This field stores the actual quantity in decimals.

### ActualShipmentQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The actual quantity of a product being shipped to a partner.

### ClonedActualQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The actual quantity copied over from an agreement from which the current sales agreement product schedule was deep cloned.

### CostPrice

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The cost of manufacturing one unit of a product.

### DerivedPlannedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Planned amount per product per schedule of a sales agreement.

### DiscountPercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Percent of discount per unit of the product for a specific schedule.

### EndDate

-   **Type**: date
-   **Properties**: Filter, Group, Sort
-   **Description**: Date on which the schedule ends.

### ForecastedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Forecasted amount per product per schedule of a sales agreement.

### ForecastedQuantity

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Forecasted Quantity per product per schedule of a sales agreement.

### ForecastedQuantityValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The forecasted quantity of a product for a specific schedule in a sales agreement. This field stores the forecasted quantity in decimals.

### IsUnderRevision

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicator of whether the sales agreement product schedule is under revision or not. In an under revision state, edits can be made and if approved, the edits are automatically incorporated and the sales agreement is reactivated.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which this record was referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which this record was viewed.

### MaximumOrderQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The maximum quantity for a product in a single order.

### MinimumPurchaseQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The minimum quantity of a product that a partner must purchase for a specific schedule.

### MinimumPurchaseRevenue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The minimum revenue of a product that must be generated for a specific schedule.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: User-defined name of the schedule.

    **note:** Make sure you enter a name that correctly captures the month, quarter, or year for the particular schedule. So, if a schedule is from 15 Aug to 15 Sept, the name by Name it 15 Aug-15Sep so that actuals are reflected correctly for that schedule.

-   **Default value**: `August`

### PlannedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: Planned amount for a product for a specific schedule.

### PlannedCostAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The cost of manufacturing the planned quantity of a product.

### PlannedMarginAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The difference between the sales price and cost price for the planned quantity of a product.

### PlannedMarginPercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The difference between the sales price and cost price for the planned quantity of a product, expressed as a percentage of the sales price.

### PlannedQuantity

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Planned quantity for a product for a specific schedule.

### PlannedQuantityValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The planned quantity of a product for a specific schedule in a sales agreement. This field stores the planned quantity in decimals.

### PlannedShipmentQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The planned quantity of a product to be shipped to a partner.

### ProposedCostPrice

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The proposed cost for one unit of a product when the sales agreement is under revision.

### ProposedDerivedPlannedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Planned amount for a product for a specific schedule when the sales agreement is under revision.

### ProposedDiscountPercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Discount per unit per schedule of the product at which you want to sell it when the sales agreement is under revision.

### ProposedPlannedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: Planned amount for a product for a specific schedule when the sales agreement is under revision.

### ProposedPlannedQuantity

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Planned quantity for a product for a specific schedule when the sales agreement is under revision.

### ProposedPlannedQtyValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The planned quantity of a product for a specific schedule in a sales agreement that's under revision. This field stores the planned quantity in decimals.

### ProposedSalesPrice

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Price per unit per schedule of the product at which you want to sell it when the sales agreement is under revision.

### SalesAgreementProductId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the sales agreement product of which the schedule is a part.

### SalesPrice

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Price per unit per schedule of the product at which you want to sell it.

### StartDate

-   **Type**: date
-   **Properties**: Filter, Group, Sort
-   **Description**: Date on which the schedule starts.

### UnallocatedOrderQuantity

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The ordered quantity of a product that isn't associated with a sales agreement.

### UnallocatedOrderRevenue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The revenue generated from an order that isn't associated with a sales agreement.

## Associated Object

This object has the following associated object. Unless noted, it is available in the same API version as this object.

**[SalesAgreementProductScheduleHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md)**

History is available for tracked fields of the object. This object is available in API version 49.0 and later.

