---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0a214257d1995dad0b82dd86b87026881f87d39e47f7ce22c2067c54c511735
title: DatacloudOwnedEntity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datacloudownedentity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datacloudownedentity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d4ccc9bcb9f8dadc6360e24541c7e7a3d42a6e758a23951440ef0f77c9a253d
products:
  - Salesforce Platform
---
# DatacloudOwnedEntity

Represents fields in the DatacloudOwnedEntity object. The DatacloudOwnedEntity object tracks user-purchased records.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataDotComKey

- **Type:** string
- **Properties:** Create, Filter, Sort
- **Description:** The Data.com contact or company record identification number used by the DatacloudPurchaseUsage object to keep track of purchased records. This is equivalent to the Data.com record ID for a contact or company.

### DatacloudEntityType

- **Type:** picklist
- **Properties:** Create, Filter, Restricted picklist, Sort
- **Description:** The type of Data.com record you want to purchase.

- 0—contact
- 1—company

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** An optional field used to name your record.

### PurchaseType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** A read only field set by the API to identify the purchase type.

- Added
- Export
- API

### PurchaseUsageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The unique identification number for the DatacloudPurchaseUsage object created by making a REST POST request.

- 0—contact
- 1—company

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** A unique identifier for the user making the purchase.

## Usage

The Datacloud object that tracks records that are purchased and owned by a specific user.

## Additional Information

**note:** When your Data.com Prospector or Data.com Clean contract expires, Data.com features, objects, and fields are removed from your org.

To support customers’ needs around compliance and to remain a leader in trust and privacy, Salesforce removed all contact data from the Data.com service on February 1, 2021.

For more information, see [Data.com Prospector and Clean Retirement](https://help.salesforce.com/articleView?id=000270376&language=en_US&type=1).

