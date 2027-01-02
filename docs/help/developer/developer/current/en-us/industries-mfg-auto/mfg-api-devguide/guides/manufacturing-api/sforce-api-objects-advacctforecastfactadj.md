---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02c7ac7b987eac2ccaf801eec4295695d35fb70379587eaf9d9274000dccb2c5
title: AdvAcctForecastFactAdj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctforecastfactadj.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastfactadj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffa4b6578260f1b1136141dcafe53a886c75968fe0d9c3844b350d711c60652c
products:
  - Manufacturing
---

# AdvAcctForecastFactAdj

Represents information about adjustments made to advanced account forecast fact records. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who’s made an adjustment to the advanced account forecast fact record.

    This is a relationship field.

-   **Relationship Name**: AdjustedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### AdvAcctForecastFactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The advanced account forecast fact record to which an adjustment was made.

    This is a polymorphic relationship field.

-   **Relationship Name**: AdvAcctForecastFact
-   **Relationship Type**: Lookup
-   **Refers To**: AAFFact__c, AdvAccountForecastFact, Country__c, Region__c, lookup_to_rebate_product__c, testRebate__c

### AdvAcctForecastMeasureDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The forecast set measure definition of the forecast fact record to which the adjustment is being made.

    This is a relationship field.

-   **Relationship Name**: AdvAcctForecastMeasureDef
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAcctForecastMeasureDef

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional information related to the adjustment of the forecast data.

### InitialValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecast value in the forecast fact record before the adjustment is made.

### UpdatedValue

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The forecast value in the forecast fact record after the adjustment is made.

