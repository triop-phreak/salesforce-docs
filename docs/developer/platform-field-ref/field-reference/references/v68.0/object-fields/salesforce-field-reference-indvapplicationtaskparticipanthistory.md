---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 653a01f0d2a52c4787bffc0cb37f2e97674e7317e623495d7e02b14c5dceeacf
title: IndvApplicationTaskParticipantHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-indvapplicationtaskparticipanthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-indvapplicationtaskparticipanthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d668d63c79356a55383e25f9f3e563e819a4c28cd4cf9ebe0b31536ad30c50bd
products:
  - Salesforce Platform
---

# IndvApplicationTaskParticipantHistory

History for tracked fields of IndvApplicationTaskParticipant.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Individual Application Task Participant History ID|id| |18| | |
|`IndvApplicationTaskParticipantId`|Individual Application Task Participant ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

