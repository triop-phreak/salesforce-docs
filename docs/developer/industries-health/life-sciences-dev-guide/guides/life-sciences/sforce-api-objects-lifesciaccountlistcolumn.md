---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 695ff9e039d2204f4b81873c59ac1dc5f862a586649272f9c00253e701ca34b9
title: LifeSciAccountListColumn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifesciaccountlistcolumn.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifesciaccountlistcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c359c60abec19643080a28059614cfb1829776bb8a576b8ab21338de32e08161
products:
  - Life Sciences
---

# LifeSciAccountListColumn

Represents the information of the columns selected from accounts or its supported direct relationship objects in account filters. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

LifeSciAccountListColumn isn't available in the Object Manager and can't be customized.

## Fields

### ColumnApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The API name of Life Science Account List Object field.

### DisplayOrder

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The display order of the Life Science Account List Column in Life Science Account List.

### LifeSciAccountListObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Stores the Life Science Account List Object associated with Life Science Account List Column.

    This is a relationship field.

-   **Relationship Name**: LifeSciAccountListObject
-   **Relationship Type**: Master-detail
-   **Refers To**: LifeScienceAccountListObject (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of Life Science Account List Column.

### SortOrderType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The sort order of the Life Science Account List Column.
-   **Possible values**:

    -   `ASC`
    -   `DESC`

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into this object.

