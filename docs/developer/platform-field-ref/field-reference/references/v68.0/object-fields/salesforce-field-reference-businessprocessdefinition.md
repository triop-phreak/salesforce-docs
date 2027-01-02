---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e99ebd858ed0c4007983a1e5915e2c2dacc3d5dd1b1486904274fe7e1ffc816c
title: BusinessProcessDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-businessprocessdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-businessprocessdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb58df54a77f63fb1e88900c9200fb08261668095aa6c4522d3349aa7a9c0762
products:
  - Salesforce Platform
---

# BusinessProcessDefinition

Setup object that stores information about stages in a customer lifecycle map. The stages are associated with surveys and questions created using Salesforce Surveys. This object is reserved for internal use, and is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BusinessProcessDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_businessprocessdefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessProcessGroupId`|Business Process Group ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Object Name|string| |80| | |
|`Id`|Business Process Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`ProcessDescription`|Description|textarea| |4000| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

