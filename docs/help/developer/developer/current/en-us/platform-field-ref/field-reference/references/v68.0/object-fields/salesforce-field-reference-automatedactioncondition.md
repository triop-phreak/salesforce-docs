---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 767dc373e1abb8e3447e7d46c3bfd7a20a78d9ee089ebc93fed7604c10aab2f8
title: AutomatedActionCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-automatedactioncondition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-automatedactioncondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ddadf47238caf30698a3d2829447cf5c6a8d6c37bc4a5b2a7519b7c6dd44c06
products:
  - Salesforce Platform
---

# AutomatedActionCondition

Represents the logical operator details for evaluating conditions in an automated action. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AutomatedActionCondition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_automatedactioncondition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AutomatedActionId`|Automated Action ID|reference| |18| | |
|`ConditionNumber`|Condition Number|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Automated Action Record Condition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Operator`|Operator|picklist| |255| | |
|`ReferenceField`|Reference Field|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`Value`|Value|textarea| |4000| | |

