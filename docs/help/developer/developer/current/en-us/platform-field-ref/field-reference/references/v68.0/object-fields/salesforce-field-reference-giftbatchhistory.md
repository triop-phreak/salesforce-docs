---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e9e6d3cfc215b4865603eeaa00b6abf9a8532cfe843360f960e996dafb869dc
title: GiftBatchHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-giftbatchhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-giftbatchhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 088099b6c585d715a4b5610153f465f188de0a587ba9544f9e0d4adffa2b839d
products:
  - Salesforce Platform
---

# GiftBatchHistory

History for tracked fields of GiftBatch.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GiftBatchId`|Gift Batch ID|reference| |18| | |
|`Id`|Gift Batch History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

