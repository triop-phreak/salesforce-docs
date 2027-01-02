---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff1b3c86710833d027d083ba897436cb2eff1b678ebe54ac075c572dcf974982
title: Campaign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-campaign.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-campaign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb5c8d449badc554c041d231bc6786dd63c350727e301b4e71027ab548dbc60b
products:
  - Salesforce Platform
---

# Campaign

Represents and tracks a marketing campaign, such as a direct mail promotion, webinar, or trade show.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Campaign](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_campaign.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualCost`|Actual Cost in Campaign|currency| | |18|0|
|`AmountAllOpportunities`|Value Opportunities in Campaign|currency| | |18|0|
|`AmountWonOpportunities`|Value Won Opportunities in Campaign|currency| | |18|0|
|`BudgetedCost`|Budgeted Cost in Campaign|currency| | |18|0|
|`CampaignImageId`|Content Document ID|reference| |18| | |
|`CampaignMemberRecordTypeId`|Record Type ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`EndDate`|End Date|date| | | | |
|`ExpectedResponse`|Expected Response (%)|percent| | |10|2|
|`ExpectedRevenue`|Expected Revenue in Campaign|currency| | |18|0|
|`Id`|Campaign ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastActivityDate`|Last Activity|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`NumberOfContacts`|Contacts in Campaign|int|9| | | |
|`NumberOfConvertedLeads`|Converted Leads in Campaign|int|9| | | |
|`NumberOfLeads`|Leads in Campaign|int|9| | | |
|`NumberOfOpportunities`|Opportunities in Campaign|int|9| | | |
|`NumberOfResponses`|Responses in Campaign|int|9| | | |
|`NumberOfWonOpportunities`|Won Opportunities in Campaign|int|9| | | |
|`NumberSent`|Num Sent in Campaign|double| | |18|0|
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent Campaign ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

## CampaignFeed

Feed tracking for Campaign.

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
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## CampaignHistory

History for tracked fields of Campaign.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CampaignId`|Campaign ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Campaign Field History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CampaignShare

Represents a sharing entry on a Campaign.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CampaignShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_campaignshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CampaignAccessLevel`|Campaign Access|picklist| |40| | |
|`CampaignId`|Campaign ID|reference| |18| | |
|`Id`|Campaign Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

