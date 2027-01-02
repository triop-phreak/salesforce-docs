---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b9ca0b08f63efb5d38db2157e9f68afddfa6fff23b3a7ef8948f7c1e3996e81
title: ProductFaultCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productfaultcode.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productfaultcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a8b18e88f4995341c29187b281b1a52d557470434185571735a41b7cd3f9d90
products:
  - Manufacturing
---

# ProductFaultCode

Represents a relationship between a product or product family and the fault code. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FaultCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The fault code associated with the product or product family.

    This field is a relationship field.

-   **Relationship Name**: FaultCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated number for the name of the product fault code.

### ProductFamily

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the product family associated with the fault code.
-   **Possible values**:

    -   `None`

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product associated with the fault code.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

