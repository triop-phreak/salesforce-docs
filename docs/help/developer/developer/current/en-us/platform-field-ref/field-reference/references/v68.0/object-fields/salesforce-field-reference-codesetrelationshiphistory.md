---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 714a03f18cc5336d89b536fd6aa8b29ba9b14715ca60134ad951c7f42ae5924e
title: CodeSetRelationshipHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-codesetrelationshiphistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-codesetrelationshiphistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd16d00509eda418e154fb4802cf8b471c3c040d833adef594df20bd84dab56f
products:
  - Salesforce Platform
---

# CodeSetRelationshipHistory

History for tracked fields of CodeSetRelationship.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CodeSetRelationshipId`|Codeset Relationship ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Codeset Relationship History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

