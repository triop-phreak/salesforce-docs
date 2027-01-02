---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3a155f259ee40267ed773c1c8706e80d3621f23a072192b9aaa6e37af335faa
title: OrderItemMaterialLineGroupHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemmateriallinegrouphistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemmateriallinegrouphistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de24460a13fcc009388f950e8f77b0984b76bcc0210f27da531c61e3592f6443
products:
  - Salesforce Platform
---

# OrderItemMaterialLineGroupHistory

History for tracked fields of OrderItemMaterialLineGroup.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Order Product Material Line Group History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrderItemMaterialLineGroupId`|Order Product Material Line Group ID|reference| |18| | |

