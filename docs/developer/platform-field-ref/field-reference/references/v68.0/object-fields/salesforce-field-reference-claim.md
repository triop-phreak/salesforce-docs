---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 490625adf93291adcb2aa6aaf1834cddb51232d51a2e319fb5ae69874cc8bf6a
title: Claim
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-claim.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-claim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0c07f32bbc562ec23bab85d4dbce987e0676dc561097f29312d76d22cf9828f
products:
  - Salesforce Platform
---

# Claim

Represents the types of claims, such as life, auto, or home.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Claim in the *Automotive Cloud Developer Guide*, *Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActualAmount`|Actual Amount|currency| | |18|2|
|`ApprovedAmount`|Approved Amount|currency| | |18|2|
|`AssessmentDate`|Assessment Date|datetime| | | | |
|`CaseId`|Case ID|reference| |18| | |
|`ClaimLossDate`|Claim Loss Date|date| | | | |
|`ClaimReason`|Claim Reason|string| |255| | |
|`ClaimReasonType`|Claim Reason Type|picklist| |40| | |
|`ClaimType`|Claim Type|picklist| |40| | |
|`ClaimTypeCode`|Claim Type Code|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EstimatedAmount`|Estimated Amount|currency| | |18|2|
|`ExpenseReserveAmount`|Expense Reserve Amount|currency| | |18|2|
|`FinalizedDate`|Finalized Date|datetime| | | | |
|`FinancialAuthorityStatus`|Financial Authority Status|picklist| |40| | |
|`FnolChannel`|FNOL Channel|picklist| |40| | |
|`Id`|Claim ID|id| |18| | |
|`IncidentId`|Incident ID|reference| |18| | |
|`IncidentSite`|Incident Site|address| | | | |
|`IncidentSiteCity`|Incident Site City|string| |40| | |
|`IncidentSiteCountry`|Incident Site Country|string| |80| | |
|`IncidentSiteGeocodeAccuracy`|Incident Site Geocode Accuracy|picklist| |40| | |
|`IncidentSiteLatitude`|Incident Site Latitude|double| | |18|15|
|`IncidentSiteLongitude`|Incident Site Longitude|double| | |18|15|
|`IncidentSitePostalCode`|Incident Site Postal Code|string| |20| | |
|`IncidentSiteState`|Incident Site State|string| |80| | |
|`IncidentSiteStreet`|Incident Site Street|textarea| |255| | |
|`InitiationDate`|Initiation Date|datetime| | | | |
|`InsuredAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`IsAuthoritiesNotified`|Authorities Notified|boolean| | | | |
|`IsClosed`|Closed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDrivable`|Drivable|boolean| | | | |
|`IsInhabitable`|Inhabitable|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LossDate`|Loss Date|datetime| | | | |
|`LossReserveAmount`|Loss Reserve Amount|currency| | |18|2|
|`LossType`|Loss Type|picklist| |40| | |
|`Name`|Claim Number|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PolicyNumberId`|Insurance Policy ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`RecordSource`|Record Source|picklist| |255| | |
|`RelatedClaimId`|Claim ID|reference| |18| | |
|`RenewalChannel`|Renewal Channel|picklist| |40| | |
|`RepairShop`|Repair Shop|string| |100| | |
|`RepairShopLocation`|Repair Shop Location|textarea| |32000| | |
|`ReportDate`|Report Date|datetime| | | | |
|`ReportNumber`|Report Number|string| |100| | |
|`ReportingAuthority`|Reporting Authority|string| |100| | |
|`Severity`|Severity|picklist| |40| | |
|`SourceId`|Source ID|reference| |18| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`Status`|Status|picklist| |40| | |
|`StatusCode`|Status Code|picklist| |255| | |
|`Summary`|Summary|textarea| |32000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAdjustedAmount`|Total Adjusted Amount|currency| | |18|0|
|`TotalClaimedAmount`|Total Claimed Amount|currency| | |18|0|
|`UsageType`|Usage Type|picklist| |255| | |
|`VisitDate`|Visit Date|datetime| | | | |
|`VisitSite`|Visit Site|textarea| |32000| | |

## ClaimFeed

Feed tracking for Claim.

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

## ClaimHistory

History for tracked fields of Claim.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClaimId`|Claim ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Claim History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ClaimShare

Sharing for Claim.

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

