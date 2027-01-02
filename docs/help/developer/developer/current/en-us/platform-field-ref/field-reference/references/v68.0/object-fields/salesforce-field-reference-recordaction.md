---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba6f682f4ee18b7df5e32068c933b5019edad3552a57f2485ac6b071ee00d275
title: RecordAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recordaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recordaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d24f79c8e2dc9144387fd42cbea4cc1faefd61d963123c3e1d7516d41d6842d4
products:
  - Salesforce Platform
---

# RecordAction

Represents a relationship between a record and an action, such as a flow. Create a RecordAction for every action that you want to associate with a particular record. Available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RecordAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recordaction.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionDefinition`|Action Definition|picklist| |255| | |
|`ActionType`|Action Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FlowDefinition`|Flow Definition ID|picklist| |255| | |
|`FlowInterviewId`|Flow Interview ID|reference| |18| | |
|`Id`|RecordAction ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsMandatory`|Is Mandatory|boolean| | | | |
|`IsUiRemoveHidden`|Hide Remove Action in UI|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Order`|Order|int|9| | | |
|`ParticipantRoleId`|ParticipantRole ID|reference| |18| | |
|`Pinned`|Pinned|picklist| |255| | |
|`RecordId`|Parent Record ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## RecordActionHistory

Represents the lifecycle of a RecordAction as it goes through different states. Available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RecordActionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_recordactionhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionDefinitionApiName`|Action Definition API Name|string| |255| | |
|`ActionDefinitionLabel`|Action Definition Label|string| |255| | |
|`ActionType`|Action Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|RecordActionHistory ID|id| |18| | |
|`IsMandatory`|Is Mandatory|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LoggedTime`|Logged Time|datetime| | | | |
|`ParentRecordId`|Parent Record ID|reference| |18| | |
|`Pinned`|Pinned|picklist| |255| | |
|`RecordActionId`|RecordAction Id|string| |18| | |
|`State`|State|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

