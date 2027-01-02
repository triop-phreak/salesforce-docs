---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c73a72a466c7de5362234c7a9d1fc1f1b84af8320244fafac2473a635db2c03
title: MarketSegmentHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-marketsegmenthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-marketsegmenthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87bc658c9700626af078a80375e1425b09e5db5337575cb6fbb293842a5de4e0
products:
  - Salesforce Platform
---

# MarketSegmentHistory

History for tracked fields of MarketSegment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Segment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MarketSegmentId`|Segment ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

