---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5b6359557f0bc48ed93795b1f262cbee31eaee2b9e2a29bb0d889d2d481106b
title: ProductRelationshipType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productrelationshiptype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productrelationshiptype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3c4d7633d50459dada903138a9207c8e36e733338a3ada9a5b4be29af88afa9
products:
  - Salesforce Platform
---

# ProductRelationshipType

Defines the relationship between two sales transaction items. For example, defines a relationship between a bundle and a bundle component. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductRelationshipType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrelationshiptype.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociatedProductRoleCat`|Associated Product Role Category|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GlobalKey`|Global Key|string| |80| | |
|`Id`|Product Relationship Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MainProductRoleCat`|Main Product Role Category|picklist| |255| | |
|`Name`|Product Relationship Type Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

