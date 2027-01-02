---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a0ced9e6029959cccc0ac0b78b23b0120524da169764794944b1169f4634287
title: ProductAttributeSetItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productattributesetitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productattributesetitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0a1455accc16c35008f5c780174e44b2aceb8434c6e0aa112e848c6f195df71
products:
  - Salesforce Platform
---

# ProductAttributeSetItem

Represents a set of attributes that can be associated with a product. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductAttributeSetItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productattributesetitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Field`|Custom Field Definition ID|picklist| |255| | |
|`FieldApiName`|FieldApiName|string| |40| | |
|`Id`|Product Attribute Set Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGroupedBy`|Grouped By|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ProductAttributeSetId`|Product Attribute Set ID|reference| |18| | |
|`Sequence`|Sequence|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

