---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6585d4a2fb26585c7c76590b36ede0e1b13546b166a939e1e088ea2739e924e
title: AdvAcctForecastAdjPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctforecastadjperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastadjperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baa4e1726eb0d040680a56281aeb61eb5f1a5a6a8e197cf08da7588dbef93b16
products:
  - Manufacturing
---

# AdvAcctForecastAdjPeriod

Represents details about the adjustment period of the advanced account forecast values. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AdjustmentDayCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The number of days during which forecast adjustments can be made.

### AdvAccountForecastSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The forecast set associated with the advanced account forecast adjustment period.

    This is a relationship field.

-   **Relationship Name**: AdvAccountForecastSet
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAccountForecastSet

### Frequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Indicates how frequently the adjustment windows will open.
-   **Possible values**:

    -   `Month`
    -   `Quarter`
    -   `Year`

### ProfileId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The profile with which the forecast set can be adjusted.

    This is a relationship field.

-   **Relationship Name**: Profile
-   **Relationship Type**: Lookup
-   **Refers To**: Profile

### StartDay

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The day when forecast adjustments can begin.

