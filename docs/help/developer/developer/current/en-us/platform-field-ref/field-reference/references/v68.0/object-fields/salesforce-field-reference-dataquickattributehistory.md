---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3026e8f9818700755a438984b697d5b5fc0bfaa58ebb6696726b668e08383a25
title: DataQuickAttributeHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataquickattributehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataquickattributehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e439fa23149ef76b2b384cc2ad5f9611cfed31dc3ae3846634eba9e3c88b0f68
products:
  - Salesforce Platform
---

# DataQuickAttributeHistory

History for tracked fields of DataQuickAttribute.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataQuickAttributeId`|Shortcut ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Shortcut History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

