---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63560d21f6c57e9472cf418d9df7c6932ed480e4f7085018315452ab09f2bb89
title: SalesAgreementProdSchdAdj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-salesagreementprodschdadjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreementprodschdadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b132cfe062d29e67f14e27aac22431f2c92507ccf9958dd6a5d8dba8737d481
products:
  - Manufacturing
---

# SalesAgreementProdSchdAdj

Represents the manual adjustments made to metric values for a sales agreement product schedule. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### AdjustedBy

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user who’s made an adjustment to the sales agreement product schedule record.

### SalesAgreementProdSchedule

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The sales agreement product schedule record to which an adjustment was made.

### AdvAcctForecastMeasureDefId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The measure definition of the advanced account forecast record to which the adjustment is being made.

### InitialValue

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The value in the sales agreement product schedule record before the adjustment is made.

### UpdatedValue

-   **Type**: number
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the adjustment made to a sales agreement product schedule.

### Comments

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional information provided by the user who made the adjustments.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the adjustment made to a sales agreement product schedule.
-   **Possible values**:

    -   `Applied`
    -   `InReview`
    -   `Rejected`

