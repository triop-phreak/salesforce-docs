---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faca185a308853238203635b8ca0941a907360ea113d3d6067231942c18c52d7
title: ProductFeaturedProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productfeaturedproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productfeaturedproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c346a506b6bc16f27f83f68854666367efe12a72e2d8ac26e7ec1bb5851981c
products:
  - Salesforce Platform
---

# ProductFeaturedProduct

Represents the user-defined collection of featured products that are meant to cross-sell or upsell with your product. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductFeaturedProduct](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productfeaturedproduct.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FeatrProdtRelaType`|Featured Product Relationship Type|picklist| |40| | |
|`FeaturedProductId`|Product ID|reference| |18| | |
|`Id`|Product Featured Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Product Featured Product Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`Sequence`|Sequence|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

