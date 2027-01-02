---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88a63f07296264f873c6b6e7e763ca73073bc7443a8470cc6beffd22ede8cafa
title: MktMLPredictionJobHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mktmlpredictionjobhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mktmlpredictionjobhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f36528effabb2dfd84d23eb57a53ad5dcc7e37c0422416327d471f69e3996c53
products:
  - Salesforce Platform
---

# MktMLPredictionJobHistory

History for tracked fields of MktMLPredictionJob.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Model Prediction Job History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MktMLPredictionJobId`|Prediction Job ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

