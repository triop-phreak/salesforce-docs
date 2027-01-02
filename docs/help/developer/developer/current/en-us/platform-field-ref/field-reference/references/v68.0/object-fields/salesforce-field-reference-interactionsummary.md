---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8e417d08bc63a128710feb81da5b1e4d1a9b8d501e77f8e8f90031a121d2278
title: InteractionSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-interactionsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-interactionsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 008493a213e12b92e2416ff1e2eddf98cccc9e49c88e7ac1b41c96808593eb03
products:
  - Salesforce Platform
---

# InteractionSummary

Represents the summary of an interaction, including confidentiality information.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InteractionSummary in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ConfidentialityType`|Confidentiality Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Interaction Summary ID|id| |18| | |
|`InteractionId`|Interaction ID|reference| |18| | |
|`InteractionPurpose`|Interaction Purpose|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MeetingNotes`|Meeting Notes|textarea| |32000| | |
|`Name`|Title|string| |255| | |
|`NextSteps`|Next Steps|textarea| |32000| | |
|`Offering`|Offering|multipicklist| |4099|0| |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartnerAccountId`|Account ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InteractionSummaryHistory

History for tracked fields of InteractionSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Interaction Summary History ID|id| |18| | |
|`InteractionSummaryId`|Interaction Summary ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## InteractionSummaryShare

Sharing for InteractionSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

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

