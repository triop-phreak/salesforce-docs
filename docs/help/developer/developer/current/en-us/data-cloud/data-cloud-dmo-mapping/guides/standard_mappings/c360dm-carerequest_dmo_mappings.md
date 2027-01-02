---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a88977fccd69c5584963ffb15a7ba2d92c5b61385147170c0bc60e13af9f4f1e
title: CareRequest DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-carerequest_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-carerequest_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd1054f1f22d78805e7c55e1bf7f4c9e73be50110ab6e359877c151427797d2b
products:
  - Data 360
---
# CareRequest DLO Mappings

The CareRequest object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CareRequest](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequest_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CareRequest DMO Object
The CareRequest DLO is mapped to the [CareRequest DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-carerequestdmo-dmo.md).


![Mapping diagram for CareRequest DLO to CareRequest DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequest_to_CareRequestDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequest DLO field **CreatedDate** maps to the CareRequest DMO Object **CreatedDate** field.
* The CareRequest DLO field **AcknowledgementLetterSentDate** maps to the CareRequest DMO Object **AcknowledgementLetterSentDateTime** field.
* The CareRequest DLO field **ActualAdmissionDate** maps to the CareRequest DMO Object **ActualAdmissionDateTime** field.
* The CareRequest DLO field **ActualDischargeDate** maps to the CareRequest DMO Object **ActualDischargeDateTime** field.
* The CareRequest DLO field **AdmissionNotes** maps to the CareRequest DMO Object **AdmissionNotesText** field.
* The CareRequest DLO field **AdmissionSource** maps to the CareRequest DMO Object **AdmissionSourceId** field.
* The CareRequest DLO field **AdmissionType** maps to the CareRequest DMO Object **AdmissionTypeId** field.
* The CareRequest DLO field **AorReceivedDate** maps to the CareRequest DMO Object **AorReceivedDateTime** field.
* The CareRequest DLO field **AorRequestedDate** maps to the CareRequest DMO Object **AorRequestedDateTime** field.
* The CareRequest DLO field **AppealRequestReasonType** maps to the CareRequest DMO Object **AppealRequestReasonType** field.
* The CareRequest DLO field **AppointedRepVerbalContactDate** maps to the CareRequest DMO Object **AppointedRepVerbalContactDateTime** field.
* The CareRequest DLO field **AppointedRepWrittenContactDate** maps to the CareRequest DMO Object **AppointedRepWrittenContactDateTime** field.
* The CareRequest DLO field **AppointedRepresentativeId** maps to the CareRequest DMO Object **AppointedRepresentativeId** field.
* The CareRequest DLO field **ApprovedLengthOfStay** maps to the CareRequest DMO Object **ApprovedLengthOfStayDayQuantity** field.
* The CareRequest DLO field **ApprovedLevelOfCare** maps to the CareRequest DMO Object **ApprovedLevelOfCare** field.
* The CareRequest DLO field **CareRequestCaseId** maps to the CareRequest DMO Object **CareRequestCaseId** field.
* The CareRequest DLO field **ClaimNumber** maps to the CareRequest DMO Object **ClaimNumberText** field.
* The CareRequest DLO field **ClinicalCaseType** maps to the CareRequest DMO Object **ClinicalCaseType** field.
* The CareRequest DLO field **CriteriaMet** maps to the CareRequest DMO Object **CriteriaMet** field.
* The CareRequest DLO field **CumulativeLengthOfStay** maps to the CareRequest DMO Object **CumulativeLengthOfStayDays** field.
* The CareRequest DLO field **CurrentLevelOfCare** maps to the CareRequest DMO Object **CurrentLevelOfCare** field.
* The CareRequest DLO field **DataSource** maps to the CareRequest DMO Object **DataSourceId** field.
* The CareRequest DLO field **DataSourceObject** maps to the CareRequest DMO Object **DataSourceObjectId** field.
* The CareRequest DLO field **DecisionDate** maps to the CareRequest DMO Object **DecisionDateTime** field.
* The CareRequest DLO field **DecisionDaysRemaining** maps to the CareRequest DMO Object **DecisionDaysRemainingQuantity** field.
* The CareRequest DLO field **DecisionLetter** maps to the CareRequest DMO Object **DecisionLetterText** field.
* The CareRequest DLO field **DecisionNotes** maps to the CareRequest DMO Object **DecisionNotesText** field.
* The CareRequest DLO field **DecisionReason** maps to the CareRequest DMO Object **DecisionReason** field.
* The CareRequest DLO field **DecisionReasonDescription** maps to the CareRequest DMO Object **DecisionReasonDescriptionText** field.
* The CareRequest DLO field **DeniedLengthOfStay** maps to the CareRequest DMO Object **DeniedLengthOfStayDayQuantity** field.
* The CareRequest DLO field **DeniedLevelOfCare** maps to the CareRequest DMO Object **DeniedLevelOfCare** field.
* The CareRequest DLO field **DispositionNotes** maps to the CareRequest DMO Object **DispositionNotesText** field.
* The CareRequest DLO field **DueDate** maps to the CareRequest DMO Object **RequestDueDateTime** field.
* The CareRequest DLO field **EffectiveFrom** maps to the CareRequest DMO Object **EffectiveFromDateTime** field.
* The CareRequest DLO field **EffectiveTo** maps to the CareRequest DMO Object **EffectiveToDateTime** field.
* The CareRequest DLO field **ExpirationDate** maps to the CareRequest DMO Object **ExpirationDateTime** field.
* The CareRequest DLO field **ExtensionRequestReceivedDate** maps to the CareRequest DMO Object **ExtensionRequestReceivedDateTime** field.
* The CareRequest DLO field **ExternalComplaintIdentifier** maps to the CareRequest DMO Object **ExternalComplaintIdentifierText** field.
* The CareRequest DLO field **FacilityRecordNumber** maps to the CareRequest DMO Object **FacilityRecordNumber** field.
* The CareRequest DLO field **FacilityRoomBedType** maps to the CareRequest DMO Object **FacilityRoomBedType** field.
* The CareRequest DLO field **FacilityRoomNumber** maps to the CareRequest DMO Object **FacilityRoomNumber** field.
* The CareRequest DLO field **FinalLevelOfCare** maps to the CareRequest DMO Object **FinalLevelOfCare** field.
* The CareRequest DLO field **FirstReviewerId** maps to the CareRequest DMO Object **FirstReviewerId** field.
* The CareRequest DLO field **FirstReviewerNotes** maps to the CareRequest DMO Object **FirstReviewerNotesText** field.
* The CareRequest DLO field **GeneralPractitionerIDObject** maps to the CareRequest DMO Object **GeneralPractitionerObject** field.
* The CareRequest DLO field **GeneralPractitionerId** maps to the CareRequest DMO Object **GeneralPractitionerId** field.
* The CareRequest DLO field **GeneralPractitionerVerbalNotifiedDate** maps to the CareRequest DMO Object **GenlPrctnrVerbalNtfyDateTime** field.
* The CareRequest DLO field **GeneralPractitionerWrittenNotifiedDate** maps to the CareRequest DMO Object **GenlPrctnrWrittenNtfyDateTime** field.
* The CareRequest DLO field **GrievanceType** maps to the CareRequest DMO Object **GrievanceType** field.
* The CareRequest DLO field **Id** maps to the CareRequest DMO Object **Id** field.
* The CareRequest DLO field **InfoReceivedDate** maps to the CareRequest DMO Object **InfoReceivedDateTime** field.
* The CareRequest DLO field **InfoRequestedDate** maps to the CareRequest DMO Object **InfoRequestedDateTime** field.
* The CareRequest DLO field **MedicalDirectorId** maps to the CareRequest DMO Object **MedicalDirectorId** field.
* The CareRequest DLO field **MedicalDirectorNotes** maps to the CareRequest DMO Object **MedicalDirectorNotesText** field.
* The CareRequest DLO field **MemberCondition** maps to the CareRequest DMO Object **MemberConditionText** field.
* The CareRequest DLO field **MemberContactDateTime** maps to the CareRequest DMO Object **MemberContactDateTime** field.
* The CareRequest DLO field **MemberFirstName** maps to the CareRequest DMO Object **MemberFirstName** field.
* The CareRequest DLO field **MemberGender** maps to the CareRequest DMO Object **MemberGender** field.
* The CareRequest DLO field **MemberGroupNumber** maps to the CareRequest DMO Object **MemberGroupNumber** field.
* The CareRequest DLO field **MemberId** maps to the CareRequest DMO Object **MemberId** field.
* The CareRequest DLO field **MemberIdentificationNumber** maps to the CareRequest DMO Object **MemberInsuranceIdentifier** field.
* The CareRequest DLO field **MemberLastName** maps to the CareRequest DMO Object **MemberLastName** field.
* The CareRequest DLO field **MemberPrimaryPlanId** maps to the CareRequest DMO Object **MemberPrimaryPlanId** field.
* The CareRequest DLO field **MemberPrognosis** maps to the CareRequest DMO Object **MemberPrognosis** field.
* The CareRequest DLO field **MemberSecondaryPlanId** maps to the CareRequest DMO Object **MemberSecondaryPlanId** field.
* The CareRequest DLO field **MemberStatus** maps to the CareRequest DMO Object **MemberStatusText** field.
* The CareRequest DLO field **MemberVerbalNotificationDate** maps to the CareRequest DMO Object **MemberVerbalNotificationDateTime** field.
* The CareRequest DLO field **MemberWrittenNotificationDate** maps to the CareRequest DMO Object **MemberWrittenNotificationDateTime** field.
* The CareRequest DLO field **ModificationDate** maps to the CareRequest DMO Object **ModificationDateTime** field.
* The CareRequest DLO field **ModifiedLengthOfStay** maps to the CareRequest DMO Object **ModifiedLengthOfStayDayQuantity** field.
* The CareRequest DLO field **ModifiedLevelOfCare** maps to the CareRequest DMO Object **ModifiedLevelOfCare** field.
* The CareRequest DLO field **Name** maps to the CareRequest DMO Object **NameInterfaceField** field.
* The CareRequest DLO field **NextReviewDate** maps to the CareRequest DMO Object **NextReviewDateTime** field.
* The CareRequest DLO field **OriginalDenialMedicalDirectorId** maps to the CareRequest DMO Object **OriginalDenialMedicalDirectorId** field.
* The CareRequest DLO field **ParProvider** maps to the CareRequest DMO Object **ParProvider** field.
* The CareRequest DLO field **PlaceOfService** maps to the CareRequest DMO Object **PlaceOfServiceId** field.
* The CareRequest DLO field **PractitionerContactDateTime** maps to the CareRequest DMO Object **PractitionerContactDateTime** field.
* The CareRequest DLO field **QuantityType** maps to the CareRequest DMO Object **CareRequestQuantityType** field.
* The CareRequest DLO field **ReceivedDate** maps to the CareRequest DMO Object **ReceivedDateTime** field.
* The CareRequest DLO field **ReferenceCareRequestCaseId** maps to the CareRequest DMO Object **ReferenceCareRequestCaseId** field.
* The CareRequest DLO field **ReferenceCaseNumber** maps to the CareRequest DMO Object **ReferenceCaseNumberText** field.
* The CareRequest DLO field **ReopenReason** maps to the CareRequest DMO Object **ReopenReasonId** field.
* The CareRequest DLO field **ReopenReasonDescription** maps to the CareRequest DMO Object **ReopenReasonDescription** field.
* The CareRequest DLO field **ReopenedDate** maps to the CareRequest DMO Object **ReopenedDateTime** field.
* The CareRequest DLO field **RequestPractitionerVerbalNotifiedDate** maps to the CareRequest DMO Object **RqstPrctnrVerbalNtfyDateTime** field.
* The CareRequest DLO field **RequestPractitionerWrittenNotifiedDate** maps to the CareRequest DMO Object **RequestPrctnrWrittenNtfyDateTime** field.
* The CareRequest DLO field **RequestedDate** maps to the CareRequest DMO Object **RequestedDateTime** field.
* The CareRequest DLO field **RequestedLengthOfStay** maps to the CareRequest DMO Object **RequestedLengthOfStayDayQuantity** field.
* The CareRequest DLO field **RequestedLevelOfCare** maps to the CareRequest DMO Object **RequestedLevelOfCareId** field.
* The CareRequest DLO field **RequesterType** maps to the CareRequest DMO Object **RequesterType** field.
* The CareRequest DLO field **RequestingPractitionerIDObject** maps to the CareRequest DMO Object **RequestingPractitionerObject** field.
* The CareRequest DLO field **RequestingPractitionerId** maps to the CareRequest DMO Object **RequestingPractitionerId** field.
* The CareRequest DLO field **RequestingPractitionerLicense** maps to the CareRequest DMO Object **RequestingPractitionerLicenseId** field.
* The CareRequest DLO field **RequestingPractitionerSpecialty** maps to the CareRequest DMO Object **RequestingPractitionerSpecialty** field.
* The CareRequest DLO field **ResolutionDate** maps to the CareRequest DMO Object **ResolutionDateTime** field.
* The CareRequest DLO field **ResolutionLetterSentDate** maps to the CareRequest DMO Object **ResolutionLetterSentDateTime** field.
* The CareRequest DLO field **ResolutionNotes** maps to the CareRequest DMO Object **ResolutionNotesText** field.
* The CareRequest DLO field **ReviewDate** maps to the CareRequest DMO Object **ReviewDateTime** field.
* The CareRequest DLO field **RootCauseNotes** maps to the CareRequest DMO Object **RootCauseNotesText** field.
* The CareRequest DLO field **ScheduledAdmissionDate** maps to the CareRequest DMO Object **ScheduledAdmissionDateTime** field.
* The CareRequest DLO field **ScheduledDischargeDate** maps to the CareRequest DMO Object **ScheduledDischargeDateTime** field.
* The CareRequest DLO field **ServicingFacilityIDObject** maps to the CareRequest DMO Object **ServicingFacilityObject** field.
* The CareRequest DLO field **ServicingFacilityId** maps to the CareRequest DMO Object **ServicingFacilityId** field.
* The CareRequest DLO field **ServicingPractitionerIDObject** maps to the CareRequest DMO Object **ServicingPractitionerObject** field.
* The CareRequest DLO field **ServicingPractitionerId** maps to the CareRequest DMO Object **ServicingPractitionerId** field.
* The CareRequest DLO field **ServicingPractitionerLicense** maps to the CareRequest DMO Object **ServicingPractitionerLicense** field.
* The CareRequest DLO field **ServicingPractitionerSpecialty** maps to the CareRequest DMO Object **ServicingPractitionerSpecialty** field.

## Mappings to the ClaimCase DMO Object
The CareRequest DLO is mapped to the [ClaimCase DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-claimcasedmo-dmo.md).


![Mapping diagram for CareRequest DLO to ClaimCase DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequest_to_ClaimCaseDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequest DLO field **CareRequestCaseId** maps to the ClaimCase DMO Object **CaseId** field.
* The CareRequest DLO field **CareRequestCaseId** maps to the ClaimCase DMO Object **Id** field.
* The CareRequest DLO field **DataSource** maps to the ClaimCase DMO Object **DataSourceId** field.
* The CareRequest DLO field **DataSourceObject** maps to the ClaimCase DMO Object **DataSourceObjectId** field.
* The CareRequest DLO field **Id** maps to the ClaimCase DMO Object **ClaimId** field.
* The CareRequest DLO field **Name** maps to the ClaimCase DMO Object **NameInterfaceField** field.
* The CareRequest DLO field **CreatedDate** maps to the ClaimCase DMO Object **CreatedDate** field.

## Mappings to the Claim DMO Object
The CareRequest DLO is mapped to the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-claimdmo-dmo.md).


![Mapping diagram for CareRequest DLO to Claim DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareRequest_to_ClaimDmo_def_v3.svg '{"class": "image-lg"}')
* The CareRequest DLO field **CreatedDate** maps to the Claim DMO Object **CreatedDate** field.
* The CareRequest DLO field **DataSource** maps to the Claim DMO Object **DataSourceId** field.
* The CareRequest DLO field **DataSourceObject** maps to the Claim DMO Object **DataSourceObjectId** field.
* The CareRequest DLO field **Id** maps to the Claim DMO Object **Id** field.
* The CareRequest DLO field **MemberId** maps to the Claim DMO Object **ClaimantId** field.
* The CareRequest DLO field **MemberPrimaryPlanId** maps to the Claim DMO Object **InsurancePolicyId** field.
* The CareRequest DLO field **Name** maps to the Claim DMO Object **NameInterfaceField** field.
* The CareRequest DLO field **RequestedDate** maps to the Claim DMO Object **InitiationDateTime** field.
* The CareRequest DLO field **TentativeServiceDate** maps to the Claim DMO Object **TentativeServiceDate** field.
