---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22626d9395242ab7ab03ca3159b4537ba64036c1538e7389cdef1b32a380125b
title: AccountForecastAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-accountforecastadjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-accountforecastadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e5bf85a07b828200505e287ae15a99984d033fa057cc65e7f5908225a799396
products:
  - Manufacturing
---

# AccountForecastAdjustment

Represents the manual adjustments made to forecast values for a particular account. This object is available in API version 47.0 and later.

## Supported Calls

`describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search()`

## Fields

### AccountProdPeriodForecastId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Lookup to the account product period ID to which adjustments are made for forecast.

### AdjustedById

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the user who makes the adjustment.

### AdjustedByName

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Name of the user who makes the adjustment.

### AdjustmentComments

-   **Type**: textarea
-   **Properties**: Nillable
-   **Description**: Notes provided by the user stating reason for adjustment.

    **note:** Adjusted comments can be updated along with either AdjustedForecastedQuantity or AdjustedForecastedRevenue.


### AdjustmentType

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: States whether adjustment is made to forecast quantity or forecast revenue.
-   **Possible values**:

    -   `Quantity`
    -   `Revenue`

**note:** To reset the adjusted quantity or adjusted revenue, deduct 999 from the value. This will reset the adjusted forecast quantity or adjusted forecast revenue to the auto-calculated value.

### FromValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Value before adjustment.

### IsActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicator of whether the adjustment is recorded as part of the edit history or not. Only last three changes, including the auto-calculated value are recorded.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which this record was referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which this record was viewed.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: Name of the record.

### ToValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Value after adjustment.

