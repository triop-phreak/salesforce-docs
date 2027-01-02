---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f360cefc5e44c1bdd416be141e2756ca5c01c6ffb05cfb1b22a8021f757fbf0
title: AdvAcctForecastDimension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctforecastdimension.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastdimension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07725e3417b7461fd9cd4c42c86442f2771bea046d9222af37d896bc4901d11a
products:
  - Manufacturing
---

# AdvAcctForecastDimension

Represents information about the dimensions selected for an advanced account forecast set. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AdvAcctForecastDimName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the dimension.

### AdvAcctForecastDimSourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The dimension source associated with the advanced account forecast set dimension record.

    This is a relationship field.

-   **Relationship Name**: AdvAcctForecastDimSource
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAcctForecastDimSource

### AdvAcctForecastSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The forecast set associated with the dimension.

    This is a relationship field.

-   **Relationship Name**: AdvAcctForecastSet
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAccountForecastSet

### DimensionFieldName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The API name of the field for the dimension in the custom object that contains the generated advanced account forecast records.
-   **Possible values**:

    -   `AccountId`—Advanced Account Forecast Fact:Account ID
    -   `Account__c`—AAFFact:Account
    -   `AdvAccountForecastSetId`—Advanced Account Forecast Fact:Advanced Account Forecast Set ID
    -   `AdvAcctForecastSetPartnerId`—Advanced Account Forecast Fact:Advanced Account Forecast Set Partner ID
    -   `Country__c`—Advanced Account Forecast Fact:Country
    -   `CreatedById`—Advanced Account Forecast Fact:Created By ID
    -   `CurrencyIsoCode`—Advanced Account Forecast Fact:Currency ISO Code
    -   `LastModifiedById`—Advanced Account Forecast Fact:Last Modified By ID
    -   `Name`—Advanced Account Forecast Fact:Name
    -   `OwnerId`—Advanced Account Forecast Fact:Owner ID
    -   `PeriodId`—Advanced Account Forecast Fact:Period ID
    -   `ProductId`—Advanced Account Forecast Fact:Product ID
    -   `Region__c`—Advanced Account Forecast Fact:Region
    -   `UserRecordAccessId`—Advanced Account Forecast Fact:Object Access Level ID

### HierarchySequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The display sequence of the dimension in the forecast data grid.

