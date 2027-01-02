---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 943147c575a4886c5420a6cfa7249a644b9f59a8b6f7e3289a6004bff882bda9
title: SerializedProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/healthcare-api/hc-sforce-api-objects-serializedproduct.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/hc-sforce-api-objects-serializedproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bf345e7c49935921730e44666f71c6a6e696b2a378e178c26e153978e5449f6
products:
  - Field Service
---

# SerializedProduct

Records serial numbers for each individual product in an inventory. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

To use this object, you need the Manage Industries Visit permission and the Industries Visit permission set license. This rule doesn’t apply to using serialized products in Field Service.

## Fields

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to an asset record.

### ExpirationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the product expires.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The last date and time this record was referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The last date and time this record was viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the serialized product record. This is auto-generated.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Reference to the owner of the record.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product that is serialized.

### ProductItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the inventory, a product item record, this serialized product belongs to.

### SerialNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The serial number of the product.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the product. Possible values include:

    -   `Available`
    -   `Consumed`
    -   `Damaged`
    -   `Lost`
    -   `Sent`
-   **Default value**: `Available`

