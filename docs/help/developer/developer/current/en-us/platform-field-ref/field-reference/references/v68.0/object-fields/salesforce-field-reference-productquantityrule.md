---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a20e08073ded234afedad545afd55432a4f868b644ab3bc59270cfa60ed3961
title: ProductQuantityRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productquantityrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productquantityrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e635c8a20b1b463f9052d6d495bc83093bb2e1ab64b80c788a34f524aca7788
products:
  - Salesforce Platform
---

# ProductQuantityRule

Represents the relationship between a quantity rule and a product. This object assigns quantity rules to a product. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductQuantityRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productquantityrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Product Quantity Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Product Quantity Rule Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`PurchaseQuantityRuleId`|Quantity Rule ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

