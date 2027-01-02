---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c020b763b5d67b8869ab2a47946ac3840d40090aaf1a2fdb091c68051349c15
title: AdvAcctForecastSetUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctforecastsetuse.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastsetuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9cded93a36fbae7d33aecd16cb22d0089fae4f940f79e629d81a775f327fd0a
products:
  - Manufacturing
---

# AdvAcctForecastSetUse

Represents a junction between an advanced account forecast set and another object whose record serves as the context for generating forecasts. For example, a manufacturing program or a Sustainability Cloud object’s record can be the context for generating forecasts. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdvAccountForecastSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The forecast set associated with the account.

    This is a relationship field.

-   **Relationship Name**: AdvAccountForecastSet
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAccountForecastSet

### ExternalReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The reference number of the manufacturing program record used to associate it with the account forecast fact records.

### ForecastContextId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The object whose record is used as the context for generating forecasts.

    This is a polymorphic relationship field.

-   **Relationship Name**: ForecastContext
-   **Relationship Type**: Lookup
-   **Refers To**: Account, ManufacturingProgram

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the advanced account forecast use record.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the advanced account forecast set partner record.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Approved`
    -   `Canceled`
    -   `Draft`
    -   `Inactive`
    -   `Rejected`
    -   `SubmittedForApproval`—Submitted For Approval

