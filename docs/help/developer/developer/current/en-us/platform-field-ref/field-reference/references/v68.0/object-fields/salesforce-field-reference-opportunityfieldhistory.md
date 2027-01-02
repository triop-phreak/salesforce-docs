---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e027ac861bc04fe7ada7285f6730f999d5ae3d95c3cbce103a4237a08dfd54c
title: OpportunityFieldHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunityfieldhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunityfieldhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 481538462f1fb77b6d47d5d50be8726feabbeaa01119ba92dc9ae034cf3da92a
products:
  - Salesforce Platform
---

# OpportunityFieldHistory

Represents the history of changes to the values in the fields of an opportunity. This object is available in versions 13.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityFieldHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunityfieldhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Opportunity History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |

