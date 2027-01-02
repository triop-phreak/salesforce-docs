---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 784823cf5e5d21f148a6c43afb7cc68a39d829922f7c13455fc710b0d933e1ce
title: PriceBookEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-pricebookentry.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricebookentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 122b39117281ff161872e76959faf8802c606ac0071248284963dc53b6dc5ead
products:
  - Revenue Cloud
---

# PriceBookEntry

Represents a product entry (an association between a Pricebook2 and Product2) in a price book. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Available only for organizations with the multicurrency feature enabled. Contains the ISO code for any currency allowed by the organization. Possible values are `BHD`—Bahraini Dinar, `JPY`—Japanese Yen, or `USD`—U.S. Dollar The default value is `USD`.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this price book entry is active (true) or not (false). Although you can never delete PricebookEntry records, your client application can set this flag to false. Inactive PricebookEntry records are hidden in many areas in the user interface. You can change this flag on a PricebookEntry record as often as necessary. The default value is `false`.

### IsArchived

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the PricebookEntry has been archived (true) or not (false). This field is set to true when the Product2 record it’s associated with is archived, or when the Pricebook2 record is archived. This field is read only. The default value is `false`.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Name of this price book entry record. This read-only field references the value in the Name field of the Product2 record.

### Pricebook2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. ID of the Pricebook2 record with which this record is associated. This field must be specified when creating Pricebook2 records. It can’t be changed in an update. This field is a relationship field.
-   **Relationship Name**: Pricebook2
-   **Relationship Type**: Lookup
-   **Refers To**: Pricebook2

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. ID of the Product2 record with which this record is associated. This field must be specified when creating Product2 records. It can’t be changed in an update. This field is a relationship field.
-   **Relationship Name**: Product2
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductCode

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Product code for this record. This read-only field references the value in the ProductCode field of the associated Product2 record.

### ProductSellingModelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The ID of the related product selling model. This field is a relationship field.
-   **Relationship Name**: ProductSellingModel
-   **Relationship Type**: Lookup
-   **Refers To**: ProductSellingModel

### UnitPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. Unit price for this price book entry. You can specify a value only if UseStandardPrice is set to false.

### UseStandardPrice

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this price book entry uses the standard price defined in the standard Pricebook2 record (true) or not (false). If set to true, then the UnitPrice field is read-only, and the value is the same as the UnitPrice value in the corresponding PricebookEntry in the standard price book (that is, the PricebookEntry record whose Pricebook2Id refers to the standard price book and whose Product2Id and CurrencyIsoCode are the same as this record). For PricebookEntry records associated with the standard Pricebook2 record, this field must be set to true. The default value is `false`.

## Usage

Use this object to define the association between your organization’s products (Product2) and your organization’s standard price book or to custom price books ( Pricebook2). Create one PricebookEntry record for each standard or custom price and currency combination for a product in a Pricebook2.

When creating these records, you must specify the IDs of the associated Pricebook2 record and Product2 record. Once these records are created, your client application can’t update these IDs.

This object is defined only for those organizations that have products enabled as a feature. If the organization doesn’t have the products feature enabled, then the PricebookEntry object doesn’t appear in the describeGlobal call, and you can’t access it.

If you delete a PriceBookEntry that is referenced by a line item, the line item is unaffected, but the PriceBookEntry is archived and unavailable from the API. Deleted PriceBookEntry records can’t be recovered.

You must load the standard price for a product before you’re permitted to load its custom prices.

Create PriceBookEntry records by using this sObject API.


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/sobjects/PricebookEntry
```

This example shows a sample request that specifies the details of a price book entry.


```nolang
{
  "ProductSellingModelId": "0jPxx0000000005EAA",
  "Product2Id": "01tLT00000A0YTlYAN",
  "IsActive": true,
  "Pricebook2Id": "01s1W000000SYXNQA4",
  "UnitPrice": "100.00"
}
```

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[PriceBookEntryChangeEvent](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-change-event.md): Change events are available for the object.

[PriceBookEntryHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

