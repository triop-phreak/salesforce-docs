---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37e139d30df753e21a1e4a2d1e0758973eefa4c97057af1d1d514196610f8216
title: LifeScienceAccountListObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescienceaccountlistobject.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescienceaccountlistobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a199eedf5a469085e3de5d209afeaf5a30c81acfaae7ba5a3f75cca900ed3d10
products:
  - Life Sciences
---

# LifeScienceAccountListObject

Represents the object that is referenced in the provider account list. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

LifeScienceAccountListObject isn't available in the Object Manager and can't be customized.

## Fields

### LifeScienceAccountListId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Stores the provider account list which is of filter _Type_.

    This field is a relationship field.

-   **Relationship Name**: LifeScienceAccountList
-   **Relationship Type**: Master-detail
-   **Refers To**: LifeScienceAccountList (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the Life Science Account List object.

### ObjectName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Stores the information about the object used in the filter.
-   **Possible values**:

    -   `Account`
    -   `ContactPointAddress `—Contact Point Address
    -   `ProviderAcctProductInfo`—Provider Account Product Information
    -   `ProviderAcctTerritoryInfo`—Provider Account Territory Information

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into the object.

