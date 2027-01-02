---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 108b81c8b1c075d37295edfd098f24d7c78341bc63d27c15deceb6027722f2ae
title: FlowInterview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowinterview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowinterview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 422a4ff6b6fa7e752b255029acf12b0e40a762b84cd9c12d15ac40d7ccc754b4
products:
  - Salesforce Platform
---

# FlowInterview

Represents a flow interview. A flow interview is a running instance of a flow. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowInterview](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowinterview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentElement`|Current Element|string| |100| | |
|`CurrentFlowVersion`|Definition Version|picklist| |255| | |
|`EngineType`|Engine Type|picklist| |255| | |
|`Error`|Error|textarea| |1000| | |
|`FlowVersionViewId`|Flow Version View ID|string| |512| | |
|`Guid`|Flow Interview Guid|string| |255| | |
|`Id`|Flow Interview ID|id| |18| | |
|`InterviewLabel`|Interview Label|string| |1000| | |
|`InterviewStatus`|Interview Status|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterFlowVersion`|Definition Version|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PauseLabel`|Pause Reason|string| |1000| | |
|`SerializedView`|Serialized version of the interview|textarea| |1000000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WasPausedFromScreen`|Was Paused From Screen|boolean| | | | |

## FlowInterviewShare

Represents a sharing entry on a FlowInterview. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowInterviewShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowinterviewshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

