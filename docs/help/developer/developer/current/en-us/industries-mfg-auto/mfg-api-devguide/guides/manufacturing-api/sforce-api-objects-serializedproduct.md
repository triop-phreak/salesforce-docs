---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc814576e640c11982b5d5397cc914e53a774d5086e570298e77be46b40a8f2b
title: SerializedProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-serializedproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-serializedproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 907da4f3f4cb074df369dc09f308d4dcbc18c6218116e4b86972837288ea01c5
products:
  - Manufacturing
---

# SerializedProduct

Records serial numbers for each product in an inventory. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The asset that’s associated with the serialized product.

  This field is a relationship field.

- **Relationship Name**: Asset
- **Relationship Type**: Lookup
- **Refers To**: Asset

### ExpirationDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date the product expires.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the serialized product record. This is auto-generated.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the serialized product.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### Product2Id

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product that is serialized.

  This field is a relationship field.

- **Relationship Name**: Product2
- **Relationship Type**: Lookup
- **Refers To**: Product2

### ProductItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product item associated with the serialized product.

  This field is a relationship field.

- **Relationship Name**: ProductItem
- **Relationship Type**: Lookup
- **Refers To**: ProductItem

### SerialNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The serial number of the product.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the product.
- **Default value**: `Available`
- **Possible values**:

  - `Available`
  - `Consumed`
  - `Damaged`
  - `Lost`
  - `Sent`

### IsUnusable

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this item is unusable (true) or not (false).

### UnusableType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The physical state of the unusable item, such as damaged, expired, lost, or stolen.
- **Possible values**:

  - `Damaged`
  - `Expired`
  - `Lost`
  - `Stolen`
  - `Missing`
