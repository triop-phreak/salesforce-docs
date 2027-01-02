---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a92a1bba984f500b82e4d320e7af646d0feb8c812f51ed096998f2506e2c67a
title: RegulatoryCodeViolation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-regulatorycodeviolation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-regulatorycodeviolation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca3355b1527c605fc73e41a74e358a8f997020cc7dd79aba3d666c086fbeb121
products:
  - Salesforce Platform
---

# RegulatoryCodeViolation

Represents the transactional violation data that has been identified during an inspection. This entity ties the inspection question that is violated, violation reason and the regulatory code details. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RegulatoryCodeViolation in the *Emergency Response Management Object Reference* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ComplianceDueDate`|Compliance Due Date|datetime| | | | |
|`CorrectiveActionDescription`|Corrective Action Description|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateCreated`|Date Created|datetime| | | | |
|`DateResolved`|Date Resolved|datetime| | | | |
|`DaysOpen`|Days Open|int|9| | | |
|`Description`|Description|string| |255| | |
|`Id`|Regulatory Code Violation ID|id| |18| | |
|`InspectionAssmntIndId`|Inspection Assessment Indicator ID|reference| |18| | |
|`InspectionId`|Visit ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Violation ID|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|picklist| |40| | |
|`RecurrenceCount`|Recurrence|int|9| | | |
|`RegulatoryCodeId`|Regulatory Code ID|reference| |18| | |
|`ResolutionNotes`|Resolution Notes|textarea| |1000| | |
|`ResponseContextId`|Response Context ID|reference| |18| | |
|`ResponseId`|Response ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ViolationTypeId`|Violation Type ID|reference| |18| | |

## RegulatoryCodeViolationFeed

Feed tracking for RegulatoryCodeViolation.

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

## RegulatoryCodeViolationHistory

History for tracked fields of RegulatoryCodeViolation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Regulatory Code Violation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RegulatoryCodeViolationId`|Regulatory Code Violation ID|reference| |18| | |

## RegulatoryCodeViolationShare

Sharing for RegulatoryCodeViolation.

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

