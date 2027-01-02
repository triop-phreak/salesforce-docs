---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 750703be23fff40dca18df4eb8806c6cd78c5c71e38dd4fc4e4969b0f9a24c8b
title: RiskHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-riskhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-riskhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33958ed0013ff6060e917d68def2f7810fc7591588e4043da2360e90e494cbc7
products:
  - Salesforce Platform
---

# RiskHistory

History for tracked fields of Risk.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Risk History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RiskId`|Risk ID|reference| |18| | |

