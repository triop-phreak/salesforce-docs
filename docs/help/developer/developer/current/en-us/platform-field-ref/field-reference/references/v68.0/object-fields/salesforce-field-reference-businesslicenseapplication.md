---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 559cd0ac3c6cc26348cbe44a63178a0651bef87b5f46b4de56bb8d409d855a46
title: BusinessLicenseApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-businesslicenseapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-businesslicenseapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61a8f6ab96e24d35e6d4c8cbaef8add9baacf8f540f744186dc2c1e4183dcf5c
products:
  - Salesforce Platform
---

# BusinessLicenseApplication

Represents an application form submitted by a business owner. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BusinessLicenseApplication in the *Emergency Response Management Object Reference*, *Emergency Response Management for Public Health Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AmountPaid`|Amount Paid|currency| | |18|2|
|`ApplicantId`|Contact ID|reference| |18| | |
|`ApplicationCaseId`|Case ID|reference| |18| | |
|`ApplicationCategory`|Application Tier|picklist| |40| | |
|`ApplicationType`|Application Type|picklist| |40| | |
|`AppliedDate`|Applied Date|datetime| | | | |
|`ApprovedDate`|Approved Date|datetime| | | | |
|`BusinessTypeId`|Business Type ID|reference| |18| | |
|`Category`|Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`Id`|Business License Application ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Updated|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LicensePermitNameId`|Business License ID|reference| |18| | |
|`LicenseTypeId`|Regulatory Authorization Type ID|reference| |18| | |
|`Name`|Application ID|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentDate`|Payment Date|datetime| | | | |
|`PrimaryOwnerId`|Contact ID|reference| |18| | |
|`RequirementsCompleteDate`|Requirements Complete Date|datetime| | | | |
|`SavedApplicationRefId`|Preliminary Application Reference ID|reference| |18| | |
|`SiteAddress`|Site Address|address| | | | |
|`SiteCity`|Site Address City|string| |40| | |
|`SiteCountry`|Site Address Country|string| |80| | |
|`SiteGeocodeAccuracy`|Site Address Geocode Accuracy|picklist| |40| | |
|`SiteLatitude`|Site Address Latitude|double| | |18|15|
|`SiteLongitude`|Site Address Longitude|double| | |18|15|
|`SitePostalCode`|Site Address Postal Code|string| |20| | |
|`SiteState`|Site Address State|string| |80| | |
|`SiteStreet`|Site Address Street|textarea| |255| | |
|`Status`|Application Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WasReturned`|Returned to Applicant|boolean| | | | |

## BusinessLicenseApplicationFeed

Feed tracking for BusinessLicenseApplication.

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

## BusinessLicenseApplicationHistory

History for tracked fields of BusinessLicenseApplication.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessLicenseApplicationId`|Business License Application ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Business License Application History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BusinessLicenseApplicationShare

Sharing for BusinessLicenseApplication.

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

