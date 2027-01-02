---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b08eb86b92201f692ab7da9469a23ebc9d2c26f60b57a7884c05108ec8acacc3
title: PartyPhilanthropicMilestone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partyphilanthropicmilestone.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partyphilanthropicmilestone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c92597d7882a9e5b51290d5cbb336e5146ff5004071c4ba0507247948ade702
products:
  - Salesforce Platform
---

# PartyPhilanthropicMilestone

Represents philanthropic activities and financial status for a period of time. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyPhilanthropicMilestone in the *Fundraising Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AssetLiquidationValue`|Asset Liquidation Value|currency| | |18|2|
|`BusinessOwnershipValue`|Business Ownership Value|currency| | |18|2|
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Date`|Date|date| | | | |
|`ExtendedSummary`|Extended Summary|textarea| |32000| | |
|`GivingLevel`|Giving Level|picklist| |40| | |
|`Id`|Party Philanthropic Milestone ID|id| |18| | |
|`Income`|Income|currency| | |18|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OtherAssetsValue`|Other Assets Value|currency| | |18|2|
|`OtherNonprofitGiftAmount`|Other Nonprofit Gift Amount|currency| | |18|2|
|`OtherNonprofitGiftCount`|Other Nonprofit Gift Count|int|9| | | |
|`OverallRating`|Overall Rating|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PtyPhilanthropicAsmtCnt`|Party Philanthropic Assessment Count|int|9| | | |
|`PtyPhilanthropicIndCnt`|Party Philanthropic Indicator Count|int|9| | | |
|`PtyPhilanthropicOccrCnt`|Party Philanthropic Occurrence Count|int|9| | | |
|`RealEstateValue`|Real Estate Value|currency| | |18|2|
|`ResponsiblePersonId`|User ID|reference| |18| | |
|`RetirementSavingsAmount`|Retirement Savings Amount|currency| | |18|2|
|`ShortSummary`|Short Summary|textarea| |1000| | |
|`StockValue`|Stock Value|currency| | |18|2|
|`StrengthsAndOpportunities`|Strengths and Opportunities|textarea| |32000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WeaknessesAndDrawbacks`|Weaknesses and Drawbacks|textarea| |32000| | |
|`WealthAmount`|Wealth Amount|currency| | |18|2|

## PartyPhilanthropicMilestoneFeed

Feed tracking for PartyPhilanthropicMilestone.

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

## PartyPhilanthropicMilestoneHistory

History for tracked fields of PartyPhilanthropicMilestone.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Philanthropic Milestone History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyPhilanthropicMilestoneId`|Party Philanthropic Milestone ID|reference| |18| | |

## PartyPhilanthropicMilestoneShare

Sharing for PartyPhilanthropicMilestone.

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

