---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 744cfd0a0ef404320fbdad9501ed6f888365108a102dea6d0f2d00f755ee7da4
title: CareBenefitVerifyRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carebenefitverifyrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carebenefitverifyrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cef4fbc2972a063efd6c2b3ecd534465dc2ec15a92948dd1b2ab90907d7c943
products:
  - Salesforce Platform
---

# CareBenefitVerifyRequest

Request for verification of benefits. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareBenefitVerifyRequest in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignedToId`|User ID|reference| |18| | |
|`AuthorizedPrescriptionId`|Authorized Prescription ID|reference| |18| | |
|`BenefitCategoryCodeId`|Code Set ID|reference| |18| | |
|`BillablePrdEndDateTime`|Billable Period End Date|datetime| | | | |
|`BillablePrdStartDateTime`|Billable Period Start Date|datetime| | | | |
|`CareProgramEnrolleeId`|Care Program Enrollee ID|reference| |18| | |
|`CareProgramId`|Care Program ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`CoverageBenefitId`|Coverage Benefit ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalUniqueIdentifier`|External Unique Identifier|string| |50| | |
|`Id`|Care Benefit Verify Request ID|id| |18| | |
|`InitialFillDuration`|Initial Fill Duration|double| | |6|2|
|`InitialFillQuantity`|Initial Fill Quantity|double| | |6|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberPlanId`|Member Plan ID|reference| |18| | |
|`Name`|Care Benefit Verify Request Name|string| |255| | |
|`OriginalPrescriptionId`|Original Prescription ID|reference| |18| | |
|`PayerId`|Account ID|reference| |18| | |
|`PlanId`|Purchaser Plan ID|reference| |18| | |
|`PrescriberId`|Healthcare Provider ID|reference| |18| | |
|`PrescriptionMedicationId`|Prescription Medication ID|reference| |18| | |
|`PriorityCodeId`|Code Set ID|reference| |18| | |
|`ProviderId`|Provider ID|reference| |18| | |
|`RelatedCareBnftVerifyRequestId`|Care Benefit Verify Request ID|reference| |18| | |
|`Request`|Request|textarea| |65536| | |
|`RequestDate`|Request Date|datetime| | | | |
|`RequestedById`|User ID|reference| |18| | |
|`RequesterId`|Requester ID|reference| |18| | |
|`ResponseBody`|Response Body|base64| | | | |
|`ResponseContentType`|Response Content Type|picklist| |255| | |
|`ResponseLength`|Response Length|int|9| | | |
|`ResponseName`|Response Name|string| |40| | |
|`SourceSystem`|Source System|string| |50| | |
|`Status`|Status|picklist| |255| | |
|`StatusReason`|Status Reason|textarea| |16000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VerificationMode`|Verification Mode|picklist| |255| | |

## CareBenefitVerifyRequestFeed

Feed tracking for CareBenefitVerifyRequest.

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

## CareBenefitVerifyRequestHistory

History for tracked fields of CareBenefitVerifyRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareBenefitVerifyRequestId`|Care Benefit Verify Request ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Benefit Verify Request History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

