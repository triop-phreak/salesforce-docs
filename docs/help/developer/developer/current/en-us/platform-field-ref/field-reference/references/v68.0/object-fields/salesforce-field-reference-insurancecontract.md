---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 588be2f2fb0f40c929e08176a09703684b74027e6f0d06a070a6cfa85480d2aa
title: InsuranceContract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancecontract.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancecontract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d21af4777c4a0f072333454ed7a7bb4bf2fc56b9418ade6ebc5f5b91a55fb5f4
products:
  - Salesforce Platform
---

# InsuranceContract

Represents insurance-specific contract information. Extension of Contract object, specifically for the insurance industry. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsuranceContract in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualRenewalDate`|Actual Renewal Date|date| | | | |
|`BrokerageAgencyId`|Producer ID|reference| |18| | |
|`BusinessLicenseId`|Business License ID|reference| |18| | |
|`ContractId`|Contract ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EnrollmentCensusId`|Group Census ID|reference| |18| | |
|`EnrollmentEndDate`|Enrollment End Date|date| | | | |
|`EnrollmentStartDate`|Enrollment Start Date|date| | | | |
|`EnrollmentWaitingPeriod`|Enrollment Waiting Period|int|9| | | |
|`Id`|Insurance Contract ID|id| |18| | |
|`IsContractLocked`|Contract Locked|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OriginalContractId`|Contract ID|reference| |18| | |
|`OriginalEndDate`|Original End Date|date| | | | |
|`OriginalStartDate`|Original Start Date|date| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PlannedRenewalDate`|Planned Renewal Date|date| | | | |
|`PriorContractId`|Contract ID|reference| |18| | |
|`ProducerId`|Producer ID|reference| |18| | |
|`RenewedFromContractId`|Contract ID|reference| |18| | |
|`ShouldAutoAssignPlan`|Auto Assign Plan|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionDetailLevel`|Transaction Detail Level|picklist| |255| | |
|`UnderwriterId`|User ID|reference| |18| | |

## InsuranceContractFeed

Feed tracking for InsuranceContract.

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

## InsuranceContractHistory

History for tracked fields of InsuranceContract.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Contract History ID|id| |18| | |
|`InsuranceContractId`|Insurance Contract ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## InsuranceContractShare

Sharing for InsuranceContract.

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

