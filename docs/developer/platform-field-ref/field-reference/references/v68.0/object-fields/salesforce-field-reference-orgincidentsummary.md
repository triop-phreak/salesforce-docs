---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5712f56a36c971acdfa13f6eaf22f10d1d76e9399642b9c6a0e255c949bd1eea
title: OrgIncidentSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orgincidentsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orgincidentsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e895cfc4ee38a9c33144f78b20f79fc66b3d38530ad1aafca853b6e2c1fa221
products:
  - Salesforce Platform
---

# OrgIncidentSummary

Represents statistics according to various categories of incidents in an organization, such as non-compliance with laws, corruptions, health and safety, discrimination, marketing and labeling, and customer privacy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OrgIncidentSummary in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Category`|Category|picklist| |40| | |
|`CorrectiveActionType`|Corrective Action Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DisclsReportingPeriodId`|Disclosure Reporting Period ID|reference| |18| | |
|`FineAmount`|Fine Amount|currency| | |18|0|
|`HazardType`|Hazard Type|picklist| |40| | |
|`HoursWorked`|Hours Worked|double| | |18|0|
|`Id`|Organization Incident Summary ID|id| |18| | |
|`IncidentCount`|Incident Count|double| | |18|0|
|`IncidentSubtype`|Incident Subtype|picklist| |40| | |
|`IncidentType`|Incident Type|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsWorkRelated`|Work Related|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PenaltyType`|Penalty Type|picklist| |40| | |
|`SubsidiaryAccountId`|Account ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## OrgIncidentSummaryFeed

Feed tracking for OrgIncidentSummary.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## OrgIncidentSummaryHistory

History for tracked fields of OrgIncidentSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Organization Incident Summary History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrgIncidentSummaryId`|Organization Incident Summary ID|reference| |18| | |

## OrgIncidentSummaryShare

Sharing for OrgIncidentSummary.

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

