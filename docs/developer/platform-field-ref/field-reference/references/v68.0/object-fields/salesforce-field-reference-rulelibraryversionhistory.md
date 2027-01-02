---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f016d2c711b579a4711cee7f714138e9c32a7e971f3afeab84a5f689dca0feff
title: RuleLibraryVersionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-rulelibraryversionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-rulelibraryversionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36cc8060d8d0ce4b69790e3ee33f5dcba9370d3ba356a11c5e7f6ca7329636ac
products:
  - Salesforce Platform
---

# RuleLibraryVersionHistory

History for tracked fields of RuleLibraryVersion.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Rule Library Version History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RuleLibraryVersionId`|Rule Library Version ID|reference| |18| | |

