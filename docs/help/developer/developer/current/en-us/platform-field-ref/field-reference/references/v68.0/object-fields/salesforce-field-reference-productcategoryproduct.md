---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8482cc4835e15156ee2ce8880aa2de585c5618391579b0030d94910360d2f0a2
title: ProductCategoryProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productcategoryproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productcategoryproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7eddc71034acda374c202f7f0b867ab0fa68f0502513e70e358cf6cd649972d
products:
  - Salesforce Platform
---

# ProductCategoryProduct

Holds the relation between product and product category to assign products to a category. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductCategoryProduct](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcategoryproduct.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CatalogId`|Catalog ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Product Category Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimaryCategory`|Is Primary Category|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductCategoryId`|Category ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductToCategory`|Product/Category Concatenation|string| |30| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductCategoryProductHistory

History for tracked fields of ProductCategoryProduct.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Category Product History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductCategoryProductId`|Product Category Product ID|reference| |18| | |

