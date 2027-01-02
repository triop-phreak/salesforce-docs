---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 005c1caeb79c2adca61e4463a6ac41bea5030fc0a4e5c615e13fe46716b4058e
title: PartyPhilanthropicOccurrence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partyphilanthropicoccurrence.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partyphilanthropicoccurrence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d335ad5fee8ab07f0c20840321b1520416adf2f52341ba516aeff69d9e177077
products:
  - Salesforce Platform
---

# PartyPhilanthropicOccurrence

xxx This object is available in API version XX.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyPhilanthropicOccurrence in the *Fundraising Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AttributedUserId`|User ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DateCollected`|Date Collected|date| | | | |
|`EstimatedValue`|Estimated Value|currency| | |18|2|
|`Id`|Party Philanthropic Occurrence ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OccurrenceType`|Occurrence Type|picklist| |40| | |
|`OtherSource`|Other Source|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParticipantId`|Contact ID|reference| |18| | |
|`PartyPhilanthropicAssessmentId`|Party Philanthropic Assessment ID|reference| |18| | |
|`RelatedOrganizationId`|Account ID|reference| |18| | |
|`ResearchType`|Research Type|picklist| |40| | |
|`SourceId`|Source ID|reference| |18| | |
|`SourceType`|Source Type|picklist| |40| | |
|`Summary`|Summary|textarea| |32000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VerificationType`|Verification Type|picklist| |255| | |

## PartyPhilanthropicOccurrenceFeed

Feed tracking for PartyPhilanthropicOccurrence.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## PartyPhilanthropicOccurrenceHistory

History for tracked fields of PartyPhilanthropicOccurrence.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Philanthropic Occurrence History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyPhilanthropicOccurrenceId`|Party Philanthropic Occurrence ID|reference| |18| | |

## PartyPhilanthropicOccurrenceShare

Sharing for PartyPhilanthropicOccurrence.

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

