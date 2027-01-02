---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b375a7dcb3403876cef7babae44b4d17e9915818fe24db983cf01f4d2f6b1ee6
title: AttribModelStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-attribmodelstage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-attribmodelstage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 900616a9d0089b87a62afde05ec5d389932e3e75adcd39bc23878686c034f9cb
products:
  - Salesforce Platform
---

# AttribModelStage

Represents a funnel stage that’s used in a predefined or custom attribution configuration. Available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AttribModelStage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attribmodelstage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllocationWeight`|Allocation Weight|int|9| | | |
|`AttribModelId`|Attribution ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EngagementSignalEnum`|Engagement Signal Enum|picklist| |255| | |
|`EngagementSignalId`|Engagement Signal ID|reference| |18| | |
|`EngagementSignalType`|Engagement Signal Type|picklist| |255| | |
|`Id`|Attribution Model Stage ID|id| |18| | |
|`IsContentMatchRequired`|Requires Content Match|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Attribution Model Stage Name|string| |255| | |
|`Sequence`|Sequence|int|9| | | |
|`StageUnionGroupName`|Stage Union Group Name|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

