---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db5d7060a3c76cbd4a0027c1c323736d2b8f5386c0ac92e4dc521c7805d9bb19
title: FundingAwardAmendment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fundingawardamendment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fundingawardamendment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8e4091ddf2ee586c32e2526d9aaf2206aa1b22a926f9a64bdd53ddd9272c7cb
products:
  - Salesforce Platform
---

# FundingAwardAmendment

Represents a modification to the scope or finances of a previously approved award. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FundingAwardAmendment in the *Grantmaking Guide* and *Public Sector Solutions Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedAwardAmount`|Adjusted Award Amount|currency| | |18|2|
|`AdjustedEndDate`|Adjusted End Date|datetime| | | | |
|`ApprovalStatus`|Approval Status|picklist| |40| | |
|`Comments`|Comments|textarea| |32000| | |
|`ContractId`|Contract ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FundingAwardId`|Funding Award ID|reference| |18| | |
|`Id`|Funding Award Amendment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSubmitted`|Submitted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProposedAwardAmount`|Proposed Award Amount|currency| | |18|2|
|`ProposedEndDate`|Proposed End Date|datetime| | | | |
|`Reason`|Reason|textarea| |32000| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

## FundingAwardAmendmentFeed

Feed tracking for FundingAwardAmendment.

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

## FundingAwardAmendmentHistory

History for tracked fields of FundingAwardAmendment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FundingAwardAmendmentId`|Funding Award Amendment ID|reference| |18| | |
|`Id`|Funding Award Amendment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

