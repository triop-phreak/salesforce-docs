---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17c99c7f8b9a17a5bee12cf6f0313a1b3c918e5300ca942c60a4592081fc388c
title: Pricebookentry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-hc-pricebookentry.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-hc-pricebookentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3b8d91ce18f904cfe44af8fa620cecf280c9f4cf27a7de10199a442ec42b6e5
products:
  - Life Sciences
---

# Pricebookentry

Represents a product entry (an association between a price book and product) in a price book.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this price book entry is active.

### IsArchived

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the price book entry has been archived (true) or not (false). This is set to `true` when the product record it’s associated with is archived, or when the price book record is archived. This field is read only. Available in API version 45.0 and later. Label is **Archived**.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Name of this price book entry record. This read-only field references the value in the Name field of the product record. Label is **Product Name**.

### Pricebook2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. ID of the price book record with which this record is associated. This field must be specified when creating price book records. It can’t be changed in an update.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. ID of the product record with which this record is associated. This field must be specified when creating product records. It can’t be changed in an update.

### ProductCode

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Product code for this record. This read-only field references the value in the **ProductCode** field of the associated product record.

### UnitPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. Unit price for this price book entry. You can specify a value only if `UseStandardPrice` is set to `false`. Label is **List Price**.

### UseStandardPrice

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this price book entry uses the standard price defined in the standard price book record.

## Usage

Use this object to define the association between your organization’s products (product) and your organization’s standard price book or to other, custom-defined price books ( price book). Create one PricebookEntry record for each standard or custom price and currency combination for a product in a price book.

When creating these records, you must specify the IDs of the associated price book record and product record. Once created, your client application can’t update these IDs.

This object is defined only for those organizations that have products enabled as a feature.

If you delete a PriceBookEntry while a line item references it, the line item is unaffected, but the PriceBookEntry will be archived and unavailable from the API. Deleted PriceBookEntry records can’t be recovered.

You must load the standard price for a product before you are permitted to load its custom price(s).

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [PricebookEntryHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

