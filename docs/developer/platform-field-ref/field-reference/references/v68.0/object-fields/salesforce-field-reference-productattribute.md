---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0204047ce6d92b12899fd9769001294a7c25e2bc15c863f56d2afd20e1e63b07
title: ProductAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e33afbed7373a01db8b970c6d4d2ee4cf2310f71b10b791bfb1dff3d546ebb9
products:
  - Salesforce Platform
---

# ProductAttribute

Represents the attributes that can be associated with a product. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductAttribute](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productattribute.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Product Attribute ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Product Attribute Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`Sequence`|Sequence|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VariantParentId`|Product ID|reference| |18| | |

