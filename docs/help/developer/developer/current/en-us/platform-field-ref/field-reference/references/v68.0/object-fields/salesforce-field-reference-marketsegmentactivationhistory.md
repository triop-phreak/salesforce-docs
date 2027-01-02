---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57ae47b88596e12ac974bfde45ca32958aa804d598855ff49d7d09fbde3ac537
title: MarketSegmentActivationHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-marketsegmentactivationhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-marketsegmentactivationhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54b8183897dcd69342fa4fc3d97e96fdd39942321264f20ad461a10180ae75cd
products:
  - Salesforce Platform
---

# MarketSegmentActivationHistory

History for tracked fields of MarketSegmentActivation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Activation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MarketSegmentActivationId`|Segment Activation ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

