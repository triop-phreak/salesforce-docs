---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9560232534264c320a308362ce365851b11926ce2ab9eabe3799a0a0e6c82c8b
title: Referral
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-referral.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-referral.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb79fda275011a91258285262f021258f77189084295c739aeb4ed3c5c47ce95
products:
  - Salesforce Platform
---

# Referral

Represents the information on client referrals in an organization. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Referral in the *Case Management Guide*, *Developer Guide*, *Public Sector Developer Guide*, and *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorizationStatus`|Authorization Status|picklist| |255| | |
|`CaseId`|Case ID|reference| |18| | |
|`Category`|Category|picklist| |40| | |
|`ClientEmail`|Client Email|email| |80| | |
|`ClientId`|Account ID|reference| |18| | |
|`ClientLanguage`|Client Language|multipicklist| |4099|0| |
|`ClientName`|Client Name|string| |255| | |
|`ClientPhone`|Client Phone|phone| |40| | |
|`Comments`|Comments|textarea| |5000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |5000| | |
|`Id`|Referral ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSelfReferred`|Self Referred|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OutboundSourceId`|Referral Outbound Source ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|picklist| |40| | |
|`ProgramId`|Referral Program ID|reference| |18| | |
|`ProviderEmail`|Provider Email|email| |80| | |
|`ProviderFacilityId`|Provider Facility ID|reference| |18| | |
|`ProviderId`|Provider ID|reference| |18| | |
|`ProviderName`|Provider Name|string| |255| | |
|`ProviderOrg`|Provider Org|string| |255| | |
|`ProviderPhone`|Provider Phone|phone| |40| | |
|`ReferralDate`|Referral Date|date| | | | |
|`ReferralScore`|Referral Score|double| | |18|0|
|`ReferralType`|Referral Type|picklist| |255| | |
|`ReferrerEmail`|Referrer Email|email| |80| | |
|`ReferrerId`|Referrer ID|reference| |18| | |
|`ReferrerName`|Referrer Name|string| |255| | |
|`ReferrerOrg`|Referrer Org|string| |255| | |
|`ReferrerPhone`|Referrer Phone|phone| |40| | |
|`Result`|Result|textarea| |1000| | |
|`ResultCategory`|Result Category|picklist| |40| | |
|`Source`|Source|picklist| |40| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`UsageType`|Usage Type|picklist| |40| | |

## ReferralFeed

Feed tracking for Referral.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## ReferralHistory

History for tracked fields of Referral.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Referral History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ReferralId`|Referral ID|reference| |18| | |

## ReferralShare

Sharing for Referral.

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

