---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7554956620f9854dfb85f829e4bf06d59db8db9719167e987d28cd9211924b0
title: AutomatedActionParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-automatedactionparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-automatedactionparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f135e5adf5717e171df7b0711181854f3b3554deee16ccc48e71b3f9559f7091
products:
  - Salesforce Platform
---

# AutomatedActionParameter

Represents the values or field references evaluated by the automated action. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AutomatedActionParameter](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_automatedactionparameter.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AutomatedActionId`|Automated Action ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Data Type|picklist| |255| | |
|`Id`|Automated Action Parameter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParameterName`|Parameter Name|string| |255| | |
|`ReferenceField`|Reference Field|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|textarea| |4000| | |

