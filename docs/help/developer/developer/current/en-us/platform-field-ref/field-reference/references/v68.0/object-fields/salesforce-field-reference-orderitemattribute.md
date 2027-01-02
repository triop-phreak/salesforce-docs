---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b159bb48d7cf3f7e6f54773a8410820af3acb919d710e2ab20a919f804e10462
title: OrderItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9c1146b307a1e5167902ae72dcaf5f2d28a0daff536193c43f910f185aaa20c
products:
  - Salesforce Platform
---

# OrderItemAttribute

Represents a virtual object that stores an attribute specified for an order item.This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OrderItemAttribute in the *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeName`|Name|string| |255| | |
|`AttributePicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`AttributeValue`|Value|string| |255| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Order Product Attribute ID|id| |18| | |
|`IsPriceImpacting`|Is Price Impacting|boolean| | | | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderItemId`|Order Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

