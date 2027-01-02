---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce54ecf0f80a46f55decf175da389936f8a14c8c6e782d25d8ec37c454d5bd4b
title: AdvAccountForecastFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-advaccountforecastfact.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-advaccountforecastfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c3242fbcb6fd2bf2236fe8ffff17373254d298d8bfe3fc8df0d6297fb3ef7e1
products:
  - Salesforce Platform
---

# AdvAccountForecastFact

Represents information about the generated advanced account forecast records. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AdvAccountForecastFact in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AdvAcctForecastSetPartnerId`|Advanced Account Forecast Set Partner ID|reference| |18| | |
|`AdvAcctForecastSetUseId`|Advanced Account Forecast Set Use ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ForecastedQuantity`|Forecasted Quantity|double| | |18|6|
|`ForecastedRevenue`|Forecasted Revenue|currency| | |14|2|
|`Id`|Advanced Account Forecast Fact ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LastYearOrderQuantity`|Last Year Order Quantity|double| | |18|6|
|`LastYearOrderRevenue`|Last Year Order Revenue|currency| | |14|2|
|`Name`|Name|string| |255| | |
|`OpportunityQuantity`|Opportunity Quantity|double| | |18|6|
|`OpportunityRevenue`|Opportunity Revenue|currency| | |14|2|
|`OrderQuantity`|Order Quantity|double| | |18|6|
|`OrderRevenue`|Order Revenue|currency| | |14|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`PeriodStartDate`|Period Start Date|date| | | | |
|`ProductId`|Product ID|reference| |18| | |
|`SalesAgreementQuantity`|Sales Agreement Quantity|double| | |18|6|
|`SalesAgreementRevenue`|Sales Agreement Revenue|currency| | |14|2|
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## AdvAccountForecastFactFeed

Feed tracking for AdvAccountForecastFact.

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

## AdvAccountForecastFactHistory

History for tracked fields of AdvAccountForecastFact.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdvAccountForecastFactId`|Advanced Account Forecast Fact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Advanced Account Forecast Fact History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AdvAccountForecastFactShare

Sharing for AdvAccountForecastFact.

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

