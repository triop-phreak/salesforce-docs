---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2104a0834eaa4ce42c96708be41d05c4f637a1e3742248facb9e0e062abddfcd
title: PricebookEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pricebookentry.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pricebookentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80c2052c209a71c277a0eeafaf4ff92bc146a7ae0b4007b213a1614bdcb04bce
products:
  - Salesforce Platform
---

# PricebookEntry

Represents a product entry (an association between a Pricebook2 and Product2) in a price book.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PricebookEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebookentry.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivePriceAdjustmentQuantity`|Active Price Adjustments|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Price Book Entry ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsArchived`|Archived|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDerived`|Is Derived|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Product Name|string| |255| | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductCode`|Product Code|string| |255| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitPrice`|List Price|currency| | |18|2|
|`UseStandardPrice`|Use Standard Price|boolean| | | | |

## PricebookEntryHistory

History for tracked fields of PricebookEntry.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Price Book Entry History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |

