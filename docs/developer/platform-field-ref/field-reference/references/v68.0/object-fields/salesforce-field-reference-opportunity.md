---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b56baca3bfb0993c78c5c2f402bac3aaf21ff36c62738481be437a32cc637697
title: Opportunity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70256fa55fe212afa1b19f1ed4b11dda4949120817d855f8accdc7d68d5c06c2
products:
  - Salesforce Platform
---

# Opportunity

Represents an opportunity, which is a sale or pending deal.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Opportunity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActivityMetricId`|Activity Metric ID|reference| |18| | |
|`ActivityMetricRollupId`|Activity Metric Rollup ID|reference| |18| | |
|`AgeInDays`|Age|int|9| | | |
|`Amount`|Amount|currency| | |18|2|
|`CampaignId`|Campaign ID|reference| |18| | |
|`CloseDate`|Close Date|date| | | | |
|`ContactId`|Contact ID|reference| |18| | |
|`ContractId`|Contract ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Opportunity Currency|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Fiscal`|Fiscal Period|string| |6| | |
|`FiscalQuarter`|Fiscal Quarter|int|8| | | |
|`FiscalYear`|Fiscal Year|int|8| | | |
|`ForecastCategory`|Forecast Category|picklist| |40| | |
|`ForecastCategoryName`|Forecast Category|picklist| |255| | |
|`HasOpenActivity`|Has Open Activity|boolean| | | | |
|`HasOpportunityLineItem`|Has Line Item|boolean| | | | |
|`HasOverdueTask`|Has Overdue Task|boolean| | | | |
|`Id`|Opportunity ID|id| |18| | |
|`IqScore`|Opportunity Score|int|9| | | |
|`IsClosed`|Closed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPriorityRecord`|Important|boolean| | | | |
|`IsWon`|Won|boolean| | | | |
|`LastActivityDate`|Last Activity|date| | | | |
|`LastActivityInDays`|Recent Activity|int|9| | | |
|`LastAmountChangedHistoryId`|Opportunity History ID|reference| |18| | |
|`LastCloseDateChangedHistoryId`|Opportunity History ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastStageChangeDate`|Last Stage Change Date|datetime| | | | |
|`LastStageChangeInDays`|Days In Stage|int|9| | | |
|`LastSyncTime`|Last Sync Time|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadSource`|Lead Source|picklist| |255| | |
|`Name`|Name|string| |120| | |
|`NextStep`|Next Step|string| |255| | |
|`OpportunityScoreId`|Opportunity Score ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |
|`Probability`|Probability (%)|percent| | |3|0|
|`PushCount`|Push Count|int|9| | | |
|`ReferralCode`|Referral Code|string| |255| | |
|`StageName`|Stage|picklist| |255| | |
|`SyncedQuoteId`|Quote ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Opportunity Type|picklist| |255| | |

## OpportunityFeed

Feed tracking for Opportunity.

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

## OpportunityShare

Represents a sharing entry on an Opportunity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunityshare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|Opportunity Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityAccessLevel`|Opportunity Access|picklist| |40| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

