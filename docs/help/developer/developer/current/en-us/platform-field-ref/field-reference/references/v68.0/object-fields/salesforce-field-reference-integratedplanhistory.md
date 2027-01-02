---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7eeb2e3ab40647e78e33e7cbc23e356095a63555d4342db1883a32c159b3bcd0
title: IntegratedPlanHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-integratedplanhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-integratedplanhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 558f397b40d495b3ecf3bf4e06914bf6fc04085dd5a19b66e8feef096b0891f6
products:
  - Salesforce Platform
---

# IntegratedPlanHistory

History for tracked fields of IntegratedPlan.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Integrated Plan History ID|id| |18| | |
|`IntegratedPlanId`|Integrated Plan ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

