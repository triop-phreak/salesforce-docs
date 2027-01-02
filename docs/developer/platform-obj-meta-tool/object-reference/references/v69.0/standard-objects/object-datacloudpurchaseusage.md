---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bb490e37bb501fa9155e0960046a54034d70c373b431685e5b2c552e9520681
title: DatacloudPurchaseUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datacloudpurchaseusage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datacloudpurchaseusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72e87a3e138c979c512c07c50949a55fc41d2cbb34344853b04f9dedf3066119
products:
  - Salesforce Platform
---

# DatacloudPurchaseUsage

Represents an object used to identify and track Data.com record purchases.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DatacloudEntityType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of Data.com record you want to purchase.

- 0—indicates contact entity type.
- 1—indicates company entity type.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** An optional field. You can add a description for your purchase.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** An optional field used to name your record.

### PurchaseType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** A read only field set by the API to identify the purchase type.

- Added
- Export
- API

### Usage

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** A read only field set by the API. It is used to track the points used to purchase records.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** A read only field set by the API that identifies the user purchasing the records.

### UserType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A read only field set by the API with 2 user types.

- Monthly Usage
- List Pool User

## Usage

The DatacloudPurchaseUsage object allows you to track Data.com record purchases for CRM users.

## Additional Information

**note:** When your Data.com Prospector or Data.com Clean contract expires, Data.com features, objects, and fields are removed from your org.

To support customers’ needs around compliance and to remain a leader in trust and privacy, Salesforce removed all contact data from the Data.com service on February 1, 2021.

For more information, see [Data.com Prospector and Clean Retirement](https://help.salesforce.com/articleView?id=000270376&language=en_US&type=1).

