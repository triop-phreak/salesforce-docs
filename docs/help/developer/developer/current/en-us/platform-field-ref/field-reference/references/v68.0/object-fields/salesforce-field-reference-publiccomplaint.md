---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b91ed2ac708b55cbf23d13d1029e899fc248293f2e06be645e98107177d902b0
title: PublicComplaint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-publiccomplaint.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-publiccomplaint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0043f7e5a083701b6438f7ec96d9d7da10acc2ec4dc81e9dd130148f6f3a80d
products:
  - Salesforce Platform
---

# PublicComplaint

Represents the complaints submitted by public users. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PublicComplaint](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_publiccomplaint.htm) in the *Case Management Guide*, *Emergency Response Management Object Reference*, *Object Reference for the Salesforce Platform*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`BusinessAddress`|Business Address|textarea| |1000| | |
|`BusinessName`|Business Name|string| |255| | |
|`CauseSubtype`|Cause Subtype|picklist| |40| | |
|`CauseType`|Cause Type|picklist| |40| | |
|`Comments`|Comments|textarea| |65000| | |
|`CompensationAmount`|Compensation Amount|currency| | |18|2|
|`ComplaintCaseId`|Case ID|reference| |18| | |
|`ComplaintCaseStatus`|Complaint Case Status|picklist| |40| | |
|`ComplaintKeyWords`|Complaint Key Words|textarea| |65000| | |
|`ComplaintSubType`|Subtype|picklist| |40| | |
|`ComplaintSummary`|Complaint Summary|textarea| |65000| | |
|`ComplaintType`|Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |20000| | |
|`Email`|Email ID|email| |80| | |
|`EscalationCause`|Escalation Cause|picklist| |40| | |
|`FirstName`|First Name|string| |255| | |
|`Id`|Public Complaint ID|id| |18| | |
|`IncidentDate`|Incident Date|date| | | | |
|`IsComplainantAuthorized`|Is Complainant Authorized|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsReporterConfidential`|Is Reporter Confidential|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |255| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MobileNumber`|Mobile Number|phone| |40| | |
|`Name`|Complaint ID|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|picklist| |40| | |
|`ProductType`|Product Type|picklist| |40| | |
|`ReceivedDate`|Received Date|date| | | | |
|`ReporterAddress`|Reporter Address|textarea| |1000| | |
|`ReporterCategory`|Reporter Category|picklist| |40| | |
|`ReporterOrganization`|Reporter Organization|string| |255| | |
|`ResolutionPriority`|Resolution Priority|int|9| | | |
|`ResolutionSummary`|Resolution Summary|textarea| |20000| | |
|`ShouldInclInRegulatoryRpt`|Include In Regulatory Report|boolean| | | | |
|`SourceType`|Source Type|picklist| |40| | |
|`Status`|Status|picklist| |40| | |
|`Subject`|Subject|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PublicComplaintFeed

Feed tracking for PublicComplaint.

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

## PublicComplaintHistory

History for tracked fields of PublicComplaint.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Public Complaint History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PublicComplaintId`|Public Complaint ID|reference| |18| | |

## PublicComplaintShare

Sharing for PublicComplaint.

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

