---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50e4761cd93174b3542b776664d12b29e4dd9ac55cd8bfc7b621fe64e03a3f47
title: CareRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carerequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e06d6f146d8113cc3031b4db3af4e461671e931554549f152308ae68aec92c4
products:
  - Salesforce Platform
---

# CareRequest

Represents the general details of a care-related request including member information, admission date, decision reason, and so on. A single request can contain multiple diagnoses, services, or drugs. Care requests include preauthorizations for drugs and services, admission notifications, concurrent review of admissions, appeals, complaints, and grievances.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareRequest in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcknowledgementLetterSentDate`|Acknowledgment Letter Sent Date|datetime| | | | |
|`ActualAdmissionDate`|Actual Admission Date|datetime| | | | |
|`ActualDischargeDate`|Actual Discharge Date|datetime| | | | |
|`AdmissionNotes`|Admission Notes|textarea| |32000| | |
|`AdmissionSource`|Admission Source|picklist| |40| | |
|`AdmissionType`|Admission Type|picklist| |40| | |
|`AorReceivedDate`|AOR Received Date|datetime| | | | |
|`AorRequestedDate`|AOR Requested Date|datetime| | | | |
|`AppealRequestReasonType`|Appeal Request Reason Type|picklist| |40| | |
|`AppointedRepVerbalContactDate`|Appointed Rep Verbal Contact Date|datetime| | | | |
|`AppointedRepWrittenContactDate`|Appointed Rep Written Contact Date|datetime| | | | |
|`AppointedRepresentativeId`|Account ID|reference| |18| | |
|`ApprovedLengthOfStay`|Approved Length of Stay|int|9| | | |
|`ApprovedLevelOfCare`|Approved Level of Care|picklist| |40| | |
|`CareRequestCaseId`|Case ID|reference| |18| | |
|`ClaimNumber`|Claim Number|string| |32| | |
|`ClinicalCaseType`|Clinical Case Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CriteriaMet`|Criteria Met|picklist| |40| | |
|`CumulativeLengthOfStay`|Cumulative Length of Stay|int|9| | | |
|`CurrentLevelOfCare`|Current Level of Care|picklist| |40| | |
|`DecisionDate`|Decision Date|datetime| | | | |
|`DecisionDaysRemaining`|Decision Days Remaining|int|9| | | |
|`DecisionLetter`|Decision Letter|textarea| |32000| | |
|`DecisionNotes`|Decision Notes|textarea| |32000| | |
|`DecisionReason`|Decision Reason|picklist| |40| | |
|`DecisionReasonDescription`|Decision Reason Description|textarea| |32000| | |
|`DeniedLengthOfStay`|Denied Length of Stay|int|9| | | |
|`DeniedLevelOfCare`|Denied Level of Care|picklist| |40| | |
|`DispositionNotes`|Disposition Notes|textarea| |32000| | |
|`DueDate`|Due Date|datetime| | | | |
|`EffectiveFrom`|Effective From|datetime| | | | |
|`EffectiveTo`|Effective To|datetime| | | | |
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`ExtensionRequestReceivedDate`|Extension Request Received Date|datetime| | | | |
|`ExternalComplaintIdentifier`|External Complaint ID|string| |255| | |
|`FacilityRecordNumber`|Facility Record Number|string| |32| | |
|`FacilityRoomBedType`|Facility Room Bed Type|picklist| |40| | |
|`FacilityRoomNumber`|Facility Room Number|string| |32| | |
|`FinalLevelOfCare`|Final Level of Care|picklist| |40| | |
|`FirstReviewerId`|User ID|reference| |18| | |
|`FirstReviewerNotes`|First Reviewer Notes|textarea| |32000| | |
|`GeneralPractitionerId`|Contact ID|reference| |18| | |
|`GeneralPractitionerVerbalNotifiedDate`|General Practitioner Verbal Notification Date|datetime| | | | |
|`GeneralPractitionerWrittenNotifiedDate`|General Practitioner Written Notification Date|datetime| | | | |
|`GrievanceType`|Grievance Type|picklist| |40| | |
|`Id`|Care Request ID|id| |18| | |
|`InfoReceivedDate`|Info Received Date|datetime| | | | |
|`InfoRequestedDate`|Info Requested Date|datetime| | | | |
|`InitialDenialNotificationDate`|Initial Denial Notification Date|date| | | | |
|`InitialDenialNotificationTime`|Initial Denial Notification Time|time| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExtendedRequest`|Extended Request|boolean| | | | |
|`IsReadmission`|Readmission|boolean| | | | |
|`IsServiceOrMedicationReceived`|Service or Medication Received|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MedicalDirectorId`|User ID|reference| |18| | |
|`MedicalDirectorNotes`|Medical Director Notes|textarea| |32000| | |
|`MemberCondition`|Member Condition|textarea| |255| | |
|`MemberContactDateTime`|Member Contact Date|datetime| | | | |
|`MemberDateOfBirth`|Member Date of Birth|date| | | | |
|`MemberFirstName`|Member First Name|string| |40| | |
|`MemberGender`|Member Gender|picklist| |40| | |
|`MemberGroupNumber`|Member Group Number|string| |64| | |
|`MemberId`|Account ID|reference| |18| | |
|`MemberIdentificationNumber`|Member ID|string| |64| | |
|`MemberLastName`|Member Last Name|string| |80| | |
|`MemberPrimaryPlanId`|Member Plan ID|reference| |18| | |
|`MemberPrognosis`|Member Prognosis|picklist| |40| | |
|`MemberSecondaryPlanId`|Member Plan ID|reference| |18| | |
|`MemberStatus`|Member Status|textarea| |255| | |
|`MemberVerbalNotificationDate`|Member Verbal Notification Date|datetime| | | | |
|`MemberWrittenNotificationDate`|Member Written Notification Date|datetime| | | | |
|`ModificationDate`|Modification Date|datetime| | | | |
|`ModifiedLengthOfStay`|Modified Length of Stay|int|9| | | |
|`ModifiedLevelOfCare`|Modified Level of Care|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`NextReviewDate`|Next Review Date|datetime| | | | |
|`OriginalDenialMedicalDirectorId`|User ID|reference| |18| | |
|`ParProvider`|Par Provider|picklist| |40| | |
|`PlaceOfService`|Place of Service|picklist| |40| | |
|`PractitionerContactDateTime`|Practitioner Contact Date|datetime| | | | |
|`QuantityType`|Quantity Type|picklist| |40| | |
|`ReceivedDate`|Received Date|datetime| | | | |
|`ReconsiderationDenialNotificationDate`|Reconsideration Denial Notification Date|date| | | | |
|`ReconsiderationDenialNotificationTime`|Reconsideration Denial Notification Time|time| | | | |
|`ReferenceCareRequestCaseId`|Case ID|reference| |18| | |
|`ReferenceCaseNumber`|Reference Case Number|string| |32| | |
|`ReopenReason`|Reopen Reason|picklist| |40| | |
|`ReopenReasonDescription`|Reopen Reason Description|textarea| |32000| | |
|`ReopenedDate`|Reopened Date|datetime| | | | |
|`RequestPractitionerVerbalNotifiedDate`|Requesting Practitioner Verbal Notification Date|datetime| | | | |
|`RequestPractitionerWrittenNotifiedDate`|Requesting Practitioner Written Notification Date|datetime| | | | |
|`RequestedDate`|Requested Date|datetime| | | | |
|`RequestedLengthOfStay`|Requested Length of Stay|int|9| | | |
|`RequestedLevelOfCare`|Requested Level of Care|picklist| |40| | |
|`RequesterType`|Requester Type|picklist| |40| | |
|`RequestingPractitionerId`|Contact ID|reference| |18| | |
|`RequestingPractitionerLicense`|Requesting Practitioner License|picklist| |40| | |
|`RequestingPractitionerSpecialty`|Requesting Practitioner Specialty|picklist| |40| | |
|`ResolutionDate`|Resolution Date|datetime| | | | |
|`ResolutionLetterSentDate`|Resolution Letter Sent Date|datetime| | | | |
|`ResolutionNotes`|Resolution Notes|textarea| |32000| | |
|`ReviewDate`|Review Date|datetime| | | | |
|`RootCauseNotes`|Root Cause Notes|textarea| |32000| | |
|`ScheduledAdmissionDate`|Scheduled Admission Date|datetime| | | | |
|`ScheduledDischargeDate`|Scheduled Discharge Date|datetime| | | | |
|`ServiceDate`|Service Date|date| | | | |
|`ServicingFacilityId`|Account ID|reference| |18| | |
|`ServicingPractitionerId`|Contact ID|reference| |18| | |
|`ServicingPractitionerLicense`|Servicing Practitioner License|picklist| |40| | |
|`ServicingPractitionerSpecialty`|Servicing Practitioner Specialty|picklist| |40| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CareRequestFeed

Feed tracking for CareRequest.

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

## CareRequestHistory

History for tracked fields of CareRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareRequestId`|Care Request ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Request History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

