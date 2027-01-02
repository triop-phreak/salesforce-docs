---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb457b31b7057e7a67660ca9659e3e4bed4b7c23cf5c836647dbbe83b6b73f5a
title: AdvAccountForecastPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advaccountforecastperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advaccountforecastperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e80e33c51b74953d93fee7220d2de29c48765595a2922277ec4753a0d37d7bbf
products:
  - Manufacturing
---

# AdvAccountForecastPeriod

Represents information about the periods for which advanced account forecasting is applied.  This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DisplayDuration

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The number of periods of the period group for which forecast is generated and displayed.

### ForecastPeriodGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The forecast period group associated with the forecast period.

    This is a relationship field.

-   **Relationship Name**: ForecastPeriodGroup
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAcctForecastPeriodGroup

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The sequence number of the period in the associated advanced account forecast period group.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of the forecast period.
-   **Possible values**:

    -   `Month`
    -   `Quarter`
    -   `Year`

