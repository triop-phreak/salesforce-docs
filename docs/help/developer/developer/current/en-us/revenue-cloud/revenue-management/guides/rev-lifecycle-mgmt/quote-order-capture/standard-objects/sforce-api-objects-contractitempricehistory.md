---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5a057f5178507af74e66c76576a8627c56938ff07cc304cdeeb29939ec99804
title: ContractItemPriceHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-contractitempricehistory.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-contractitempricehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77f86fa055e994f4b93b51b31ae65906b07e84d79247acaa8c7aefdbb51333d7
products:
  - Revenue Cloud
---

# ContractItemPriceHistory

Represents the history of changes to the values in the fields of a ContractItemPrice object. This object is available in API version 61.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

This object is available in Enterprise, Unlimited, and Developer Editions of Revenue Cloud.

## Fields

### ContractItemPriceId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the ContractItemPrice record.

This field is a relationship field.

-   **Relationship Name**: ContractItemPrice
-   **Relationship Type**: Lookup
-   **Refers To**: ContractItemPrice

### DataType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Data type of the field that was changed.

Valid values are:

-   `Address`
-   `AnyType`
-   `AutoNumber`
-   `Base64`
-   `BitVector`
-   `Boolean`
-   `Content`
-   `Currency`
-   `DataCategoryGroupReference`
-   `DateOnly`
-   `DateTime`
-   `Division`
-   `Double`
-   `DynamicEnum`
-   `Email`
-   `EncryptedBase64`
-   `EncryptedText`
-   `EntityId`
-   `EnumOrId`
-   `ExternalId`
-   `Fax`
-   `File`
-   `HtmlMultiLineText`
-   `HtmlStringPlusClob`
-   `InetAddress`
-   `Json`
-   `Location`
-   `MultiEnum`
-   `MultiLineText`
-   `Namespace`
-   `Percent`
-   `PersonName`
-   `Phone`
-   `Raw`
-   `RecordType`
-   `SfdcEncryptedText`
-   `SimpleNamespace`
-   `StringPlusClob`
-   `Switchable_PersonName`
-   `Text`
-   `TimeOnly`
-   `Url`
-   `YearQuarter`

### Field

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Name of the field that was changed.

Possible values are:

-   `AdjustmentMethod`
-   `Contract`
-   `DiscountType`
-   `DiscountValue`
-   `EndDate`
-   `Item`
-   `Name`
-   `Price`
-   `ProductSellingModel`
-   `StartDate`
-   `created`
-   `customPersonMerged`
-   `feedEvent`
-   `individualMerged`
-   `locked`—Record locked.
-   `ownerAccepted`—Owner (Accepted)
-   `ownerAssignment`—Owner (Assignment)
-   `unlocked`—Record unlocked.

### NewValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: New value of the field that was changed.

### OldValue

-   **Type**: anyType
-   **Properties**: Nillable, Sort
-   **Description**: Latest value of the field before it was changed.

