---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbcd7933241af3095a73b13b46bc5716786568d71f24654ff2605dd35bf14fce
title: Benefit Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c4c79b6c2be9339530070f70e2474665dfc8accf5e7be37e72ec3cc4f6c283e
products:
  - Data 360
---
# Benefit Assignment DMO

## Object Properties

**Object API Name:** `ssot__BenefitAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EnrolleeId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **EnrolleeId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CarePlanId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Goal Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goalassignmentdmo-dmo.md) `Id` field.
- **BenefitId** has a FOREIGNKEY relationship with the [Program Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programbenefitdmo-dmo.md) `Id` field.
- **ProgramEnrollmentId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LearnerFinclAidApplnId** has a FOREIGNKEY relationship with the [Learner Financial Aid Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerfinancialaidapplicationdmo-dmo.md) `Id` field.
- **BaseBenefitId** has a FOREIGNKEY relationship with the [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.md) `Id` field.


## Fields

- [AcceptedAmount](#acceptedamount)
- [AcceptedDate](#accepteddate)
- [AssignmentDate](#assignmentdate)
- [AwardDate](#awarddate)
- [AwardStatus](#awardstatus)
- [BaseBenefitId](#basebenefitid)
- [BenefitAssignmentPriority](#benefitassignmentpriority)
- [BenefitAssignmentStatus](#benefitassignmentstatus)
- [BenefitId](#benefitid)
- [CarePlanId](#careplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EligibilityDeterminationmethod](#eligibilitydeterminationmethod)
- [EndDateTime](#enddatetime)
- [EnrolleeId](#enrolleeid)
- [EnrollmentCount](#enrollmentcount)
- [EntitlementAmount](#entitlementamount)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsCanceled](#iscanceled)
- [IsDisplayedInAgentSummary](#isdisplayedinagentsummary)
- [KQ_BaseBenefitId](#kq_basebenefitid)
- [KQ_BenefitId](#kq_benefitid)
- [KQ_CarePlanId](#kq_careplanid)
- [KQ_EnrolleeId](#kq_enrolleeid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LearnerFinclAidApplnId](#kq_learnerfinclaidapplnid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ParentRecordId](#kq_parentrecordid)
- [KQ_ProgramEnrollmentId](#kq_programenrollmentid)
- [KQ_ProviderId](#kq_providerid)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [LearnerFinclAidApplnId](#learnerfinclaidapplnid)
- [LoyaltyBenefitId](#loyaltybenefitid)
- [MaximumBenefitAmount](#maximumbenefitamount)
- [MinimumBenefitAmount](#minimumbenefitamount)
- [Name](#name)
- [Name](#name)
- [OfferedAmount](#offeredamount)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ParentRecordId](#parentrecordid)
- [PayoutFrequency](#payoutfrequency)
- [ProgramEnrollmentId](#programenrollmentid)
- [ProviderId](#providerid)
- [ReasonText](#reasontext)
- [RecertificationDueDate](#recertificationduedate)
- [RecertificationStatus](#recertificationstatus)
- [RejectedDate](#rejecteddate)
- [StartDateTime](#startdatetime)
- [TerminationNotificationDate](#terminationnotificationdate)
- [TerminationReason](#terminationreason)
- [UnitOfMeasureId](#unitofmeasureid)

### AcceptedAmount

- **Field API Name:** `AcceptedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The amount of the benefit that the learner accepted.

### AcceptedDate

- **Field API Name:** `AcceptedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the learner accepted the benefit.

### AssignmentDate

- **Field API Name:** `AssignmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the benefit is assigned to the enrollee.

### AwardDate

- **Field API Name:** `AwardDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the benefit was awarded to the learner.

### AwardStatus

- **Field API Name:** `AwardStatus__c`
- **Data Type:** TEXT
- **Description:** An award status that controls things like whether to include the amount totals or not. Examples: Offered, Accepted, Disbursed.

### BaseBenefitId

- **Field API Name:** `BaseBenefitId__c`
- **Data Type:** TEXT
- **Description:** The reference to the benefit that's associated with the benefit assignment.

### BenefitAssignmentPriority

- **Field API Name:** `ssot__BenefitAssignmentPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of the benefit.

### BenefitAssignmentStatus

- **Field API Name:** `ssot__BenefitAssignmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the benefit assignment.

### BenefitId

- **Field API Name:** `ssot__BenefitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CarePlanId

- **Field API Name:** `ssot__CarePlanId__c`
- **Data Type:** TEXT
- **Description:** Care plan associated with this assigned benefit.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EligibilityDeterminationmethod

- **Field API Name:** `EligibilityDeterminationmethod__c`
- **Data Type:** TEXT
- **Description:** Specifies the method used to determine the eligibility of the enrollee for the benefit.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date up to when the assignment is valid.

### EnrolleeId

- **Field API Name:** `ssot__EnrolleeId__c`
- **Data Type:** TEXT
- **Description:** Name of the benefit assignee.

### EnrollmentCount

- **Field API Name:** `ssot__EnrollmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the benefit is applicable to an individual.

### EntitlementAmount

- **Field API Name:** `ssot__EntitlementAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the beneficiary is entitled to receive during an enrollment period.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this BenefitAssignment record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference to the individual learner that's associated with the benefit assignment.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCanceled

- **Field API Name:** `IsCanceled__c`
- **Data Type:** BOOLEAN
- **Description:** If true, the benefit assigned to the individual was canceled.

### IsDisplayedInAgentSummary

- **Field API Name:** `IsDisplayedInAgentSummary__c`
- **Data Type:** BOOLEAN
- **Description:** If mapped to true, it will include the record in the summary of records displayed in the Financial Aid Agent.

### KQ_BaseBenefitId

- **Field API Name:** `KQ_BaseBenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BaseBenefitId

### KQ_BenefitId

- **Field API Name:** `KQ_BenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitId

### KQ_CarePlanId

- **Field API Name:** `KQ_CarePlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanId

### KQ_EnrolleeId

- **Field API Name:** `KQ_EnrolleeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnrolleeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LearnerFinclAidApplnId

- **Field API Name:** `KQ_LearnerFinclAidApplnId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerFinclAidApplnId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ParentRecordId

- **Field API Name:** `KQ_ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentRecordId

### KQ_ProgramEnrollmentId

- **Field API Name:** `KQ_ProgramEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramEnrollmentId

### KQ_ProviderId

- **Field API Name:** `KQ_ProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderId

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### LearnerFinclAidApplnId

- **Field API Name:** `LearnerFinclAidApplnId__c`
- **Data Type:** TEXT
- **Description:** The reference to the learner's financial aid application.

### LoyaltyBenefitId

- **Field API Name:** `ssot__LoyaltyBenefitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MaximumBenefitAmount

- **Field API Name:** `ssot__MaximumBenefitAmount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum amount that can be disbursed for a period.

### MinimumBenefitAmount

- **Field API Name:** `ssot__MinimumBenefitAmount__c`
- **Data Type:** DOUBLE
- **Description:** The minimum amount that can be disbursed for a period.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the benefit assignment.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the benefit assignment.

### OfferedAmount

- **Field API Name:** `OfferedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The amount of the benefit that the learner was offered.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Reference to the object that owns this record.

### ParentRecordId

- **Field API Name:** `ssot__ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** The care plan or individual application or goal assignment record associated with the benefit assignment.

### PayoutFrequency

- **Field API Name:** `PayoutFrequency__c`
- **Data Type:** TEXT
- **Description:** Specifies the Payout frequency at which the benefit is applied.

### ProgramEnrollmentId

- **Field API Name:** `ssot__ProgramEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the program enrollment record that's associated with the benefit assignment.

### ProviderId

- **Field API Name:** `ssot__ProviderId__c`
- **Data Type:** TEXT
- **Description:** The Contact who provides the benefit associated with the benefit assignment.

### ReasonText

- **Field API Name:** `ReasonText__c`
- **Data Type:** TEXT
- **Description:** Reason for Approval or Rejection.

### RecertificationDueDate

- **Field API Name:** `ssot__RecertificationDueDate__c`
- **Data Type:** DATEONLY
- **Description:** Next recertification date for this benefit assignment.

### RecertificationStatus

- **Field API Name:** `RecertificationStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the recertification status.

### RejectedDate

- **Field API Name:** `RejectedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the learner rejected the benefit.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date from when the assignment begins.

### TerminationNotificationDate

- **Field API Name:** `TerminationNotificationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the benefit termination notice was delivered.

### TerminationReason

- **Field API Name:** `TerminationReason__c`
- **Data Type:** TEXT
- **Description:** Specifies the reason for terminating the benefit assignment.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The identifier of the unit of measure that's used to calculate the benefit type.
