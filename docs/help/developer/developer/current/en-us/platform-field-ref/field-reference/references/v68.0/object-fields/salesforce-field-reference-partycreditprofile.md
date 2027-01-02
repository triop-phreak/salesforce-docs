---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64b4e7ff0d2b8d6160c6cd701ff230b4194f12ea64b9cc0eca1660f73363a570
title: PartyCreditProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partycreditprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partycreditprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80a09de4f4f43b2831df8f49deee450164ce3f65a3be05032d7ccd9ffb011606
products:
  - Salesforce Platform
---

# PartyCreditProfile

Represents the credit score details for a party. This object is available in API version 60 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyCreditProfile in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BureauReportedFirstName`|Bureau Reported First Name|string| |40| | |
|`BureauReportedIdNumber`|Bureau Reported Identification Number|string| |40| | |
|`BureauReportedIdType`|Bureau Reported Identification Type|picklist| |40| | |
|`BureauReportedLastName`|Bureau Reported Last Name|string| |40| | |
|`BureauRptDateOfBirth`|Bureau Reported Date Of Birth|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditBureauName`|Credit Bureau Name|picklist| |40| | |
|`CreditPrflReportIdentifier`|Credit Profile Report Identifier|string| |255| | |
|`CreditScore`|Credit Score|int|9| | | |
|`CreditScoreDate`|Credit Score Date|date| | | | |
|`Id`|Party Credit Profile ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsVerified`|Verified|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReferenceObjectId`|Reference Object ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalExposureAmount`|Total Exposure Amount|currency| | |18|0|

## PartyCreditProfileFeed

Feed tracking for PartyCreditProfile.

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

## PartyCreditProfileHistory

History for tracked fields of PartyCreditProfile.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Credit Profile History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyCreditProfileId`|Party Credit Profile ID|reference| |18| | |

## PartyCreditProfileShare

Sharing for PartyCreditProfile.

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

