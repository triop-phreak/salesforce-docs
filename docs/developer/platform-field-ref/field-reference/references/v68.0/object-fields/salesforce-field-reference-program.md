---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cb18b9a626223c80c47b41345fbe8ba4449b3a02a905be99b157ccb8cbf963d
title: Program
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-program.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fad577f236f7d8a06ec5bcf6c76709df22e3c374a90f3bb3a9b8561bdaa2b87
products:
  - Salesforce Platform
---

# Program

Represents information about the enrollment and disbursement of benefits in a program.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Program in the *Developer Guide*, *Education Cloud Developer Guide*, *Energy and Utilities Cloud Developer Guide*, *Program Management Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanTemplateId`|Action Plan Template ID|reference| |18| | |
|`ActiveEnrolleeCount`|Active Enrollee Count|double| | |18|0|
|`AdditionalContext`|Additional Context|textarea| |5000| | |
|`ApplicationAppealLimit`|Application Appeal Limit|int|9| | | |
|`ApplicationFormTemplateId`|Application Form Template ID|reference| |18| | |
|`BusinessSector`|Business Sector|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentMonthDisbCount`|Current Month Disbursed Count|double| | |8|2|
|`CurrentYearDisbCount`|Current Year Disbursed Count|double| | |8|2|
|`DefaultImageComment`|Default Image Comment|string| |255| | |
|`DefaultImageUrl`|Default Image URL|url| |1000| | |
|`EffectiveYear`|Effective Year|string| |4| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Program ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRegulatoryProgram`|Regulatory Program|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentProgramId`|Program ID|reference| |18| | |
|`PreviousMonthDisbCount`|Previous Month Disbursed Count|double| | |8|2|
|`PreviousYearDisbCount`|Previous Year Disbursed Count|double| | |8|2|
|`ProgramCode`|Program Code|string| |255| | |
|`ProgramDeliveryType`|Program Delivery Type|picklist| |40| | |
|`ProgramManagerId`|User ID|reference| |18| | |
|`ProgramType`|Program Type|picklist| |40| | |
|`RegulatoryProgramName`|Regulatory Program Name|string| |255| | |
|`ShortForm`|Short Form|string| |255| | |
|`Stakeholder`|Stakeholder|picklist| |40| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`Summary`|Summary|string| |100| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalEnrolleeCount`|Total Enrollee Count|double| | |18|0|
|`UsageType`|Usage Type|picklist| |255| | |

## ProgramFeed

Feed tracking for Program.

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

## ProgramHistory

History for tracked fields of Program.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramId`|Program ID|reference| |18| | |

## ProgramShare

Sharing for Program.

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

