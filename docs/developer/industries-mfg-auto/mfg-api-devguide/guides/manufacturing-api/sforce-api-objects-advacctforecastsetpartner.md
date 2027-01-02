---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99e00c3fb82c1d67b0e578ef7cfd47f339b4b524dfe969de649987f2cff849a5
title: AdvAcctForecastSetPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctforecastsetpartner.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastsetpartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30ec2cfc3df23d1ebd01bb0eeb11e4c3c778fc357faad47954c0acc4607ca79d
products:
  - Manufacturing
---

# AdvAcctForecastSetPartner

Represents a junction between an advanced account forecast set and an account. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account that uses the forecast set for generating advanced account forecast records.

    This is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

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
-   **Description**: The reference number of the account forecast set partner record used to associate it with the account forecast fact records.

### LastCalculationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the advanced account forecast values were last calculated for the associated account and forecast set.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**:

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the advanced account forecast set partner record.

    If a partner record is inactive, you can’t edit the corresponding forecast fact records.

-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Draft`
    -   `Inactive`

