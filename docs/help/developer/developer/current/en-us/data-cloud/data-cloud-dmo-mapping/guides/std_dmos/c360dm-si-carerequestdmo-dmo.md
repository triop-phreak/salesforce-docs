---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e25ad390116a7c5a049ec0a5f799660dc62421fcd54d143c2a51f1e1c50f09fc
title: Care Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carerequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50b25c30a76e53f09d35f7b051cb807bf4d6ed501d82597adbce78f9ee6a0512
products:
  - Data 360
---
# Care Request DMO

## Object Properties

**Object API Name:** `ssot__CareRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GeneralPractitionerId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **FirstReviewerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CareRequestCaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **MemberSecondaryPlanId** has a FOREIGNKEY relationship with the [Member Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-memberplandmo-dmo.md) `Id` field.
- **MemberPrimaryPlanId** has a FOREIGNKEY relationship with the [Member Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-memberplandmo-dmo.md) `Id` field.
- **MemberId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **MemberAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MedicalDirectorId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **GeneralPractitionerId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **UnitofMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ServicingPractitionerId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **RequestingPractitionerId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **RequestingPractitionerId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ReopenedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ReferenceCareRequestCaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **OriginalDenialMedicalDirectorId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ServicingFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **PlaceOfServiceId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **ServicingPractitionerSpecialty** has a FOREIGNKEY relationship with the [Healthcare Provider Specialty DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderspecialtydmo-dmo.md) `Id` field.
- **RequestingPractitionerSpecialty** has a FOREIGNKEY relationship with the [Healthcare Provider Specialty DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderspecialtydmo-dmo.md) `Id` field.
- **AppointedRepresentativeId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **HealthPlanSubscriberId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ServicingFacilityId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.


## Fields

- [AcknowledgementLetterSentDateTime](#acknowledgementlettersentdatetime)
- [ActualAdmissionDateTime](#actualadmissiondatetime)
- [ActualDischargeDateTime](#actualdischargedatetime)
- [AdmissionNotesText](#admissionnotestext)
- [AdmissionSourceID](#admissionsourceid)
- [AdmissionTypeID](#admissiontypeid)
- [AmbulanceTransportReason](#ambulancetransportreason)
- [AmbulanceTransportType](#ambulancetransporttype)
- [AorReceivedDateTime](#aorreceiveddatetime)
- [AorRequestedDateTime](#aorrequesteddatetime)
- [AppealEffectuationDateTime](#appealeffectuationdatetime)
- [AppealRequestReasonType](#appealrequestreasontype)
- [AppointedRepresentativeId](#appointedrepresentativeid)
- [AppointedRepVerbalContactDateTime](#appointedrepverbalcontactdatetime)
- [AppointedRepWrittenContactDateTime](#appointedrepwrittencontactdatetime)
- [ApprovedLengthOfStayDayQuantity](#approvedlengthofstaydayquantity)
- [ApprovedLevelOfCare](#approvedlevelofcare)
- [AuthorizationReferenceIdentifier](#authorizationreferenceidentifier)
- [CareRequestCaseId](#carerequestcaseid)
- [CareRequestQuantityType](#carerequestquantitytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimNumberText](#claimnumbertext)
- [ClinicalCaseType](#clinicalcasetype)
- [CoveragePlanType](#coverageplantype)
- [CreatedDate](#createddate)
- [CriteriaMet](#criteriamet)
- [CumulativeLengthOfStayDays](#cumulativelengthofstaydays)
- [CurrentLevelOfCare](#currentlevelofcare)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecisionDateTime](#decisiondatetime)
- [DecisionDaysRemainingQuantity](#decisiondaysremainingquantity)
- [DecisionLetterText](#decisionlettertext)
- [DecisionNotesText](#decisionnotestext)
- [DecisionReason](#decisionreason)
- [DecisionReasonDescriptionText](#decisionreasondescriptiontext)
- [DeniedLengthOfStayDayQuantity](#deniedlengthofstaydayquantity)
- [DeniedLevelOfCare](#deniedlevelofcare)
- [DispositionNotesText](#dispositionnotestext)
- [DocAttachmentStatus](#docattachmentstatus)
- [EffectiveFromDateTime](#effectivefromdatetime)
- [EffectiveToDateTime](#effectivetodatetime)
- [ExpirationDateTime](#expirationdatetime)
- [ExtensionRequestReceivedDateTime](#extensionrequestreceiveddatetime)
- [ExternalComplaintIdentifierText](#externalcomplaintidentifiertext)
- [FacilityRecordNumber](#facilityrecordnumber)
- [FacilityRoomBedType](#facilityroombedtype)
- [FacilityRoomNumber](#facilityroomnumber)
- [FinalLevelOfCare](#finallevelofcare)
- [FirstReviewerId](#firstreviewerid)
- [FirstReviewerNotesText](#firstreviewernotestext)
- [GeneralPractitionerId](#generalpractitionerid)
- [GeneralPractitionerObject](#generalpractitionerobject)
- [GenlPrctnrVerbalNtfyDateTime](#genlprctnrverbalntfydatetime)
- [GenlPrctnrWrittenNtfyDateTime](#genlprctnrwrittenntfydatetime)
- [GrievanceType](#grievancetype)
- [HealthPlanSubscriberId](#healthplansubscriberid)
- [HomeHealthCertificationEndDate](#homehealthcertificationenddate)
- [HomeHealthCertificationStartDate](#homehealthcertificationstartdate)
- [HomeHealthStartDate](#homehealthstartdate)
- [Id](#id)
- [IndependentReviewDeterminationDate](#independentreviewdeterminationdate)
- [IndependentReviewDeterminationText](#independentreviewdeterminationtext)
- [IndependentReviewSubmissionDateTime](#independentreviewsubmissiondatetime)
- [InfoReceivedDateTime](#inforeceiveddatetime)
- [InfoRequestedDateTime](#inforequesteddatetime)
- [InitialDenialNotificationDate](#initialdenialnotificationdate)
- [InitialDenialNotificationTime](#initialdenialnotificationtime)
- [InternalOrganizationId](#internalorganizationid)
- [IsExtendedRequest](#isextendedrequest)
- [IsIndependentReviewRequired](#isindependentreviewrequired)
- [IsMedicareCoverage](#ismedicarecoverage)
- [IsParticipatingProvider](#isparticipatingprovider)
- [IsReadmission](#isreadmission)
- [IsServiceOrMedicationReceived](#isserviceormedicationreceived)
- [KQ_CareRequestCaseId](#kq_carerequestcaseid)
- [KQ_FirstReviewerId](#kq_firstreviewerid)
- [KQ_GeneralPractitionerId](#kq_generalpractitionerid)
- [KQ_Id](#kq_id)
- [KQ_MedicalDirectorId](#kq_medicaldirectorid)
- [KQ_MemberAccountId](#kq_memberaccountid)
- [KQ_MemberId](#kq_memberid)
- [KQ_MemberPrimaryPlanId](#kq_memberprimaryplanid)
- [KQ_MemberSecondaryPlanId](#kq_membersecondaryplanid)
- [KQ_OriginalDenialMedicalDirectorId](#kq_originaldenialmedicaldirectorid)
- [KQ_PlaceOfServiceId](#kq_placeofserviceid)
- [KQ_ReferenceCareRequestCaseId](#kq_referencecarerequestcaseid)
- [KQ_ReopenedById](#kq_reopenedbyid)
- [KQ_RequestingPractitionerId](#kq_requestingpractitionerid)
- [KQ_RequestingPractitionerSpecialty](#kq_requestingpractitionerspecialty)
- [KQ_ServicingFacilityId](#kq_servicingfacilityid)
- [KQ_ServicingPractitionerId](#kq_servicingpractitionerid)
- [KQ_ServicingPractitionerSpecialty](#kq_servicingpractitionerspecialty)
- [KQ_UnitofMeasureId](#kq_unitofmeasureid)
- [MedicalDirectorId](#medicaldirectorid)
- [MedicalDirectorNotesText](#medicaldirectornotestext)
- [MemberAccountId](#memberaccountid)
- [MemberConditionText](#memberconditiontext)
- [MemberContactDateTime](#membercontactdatetime)
- [MemberDateOfBirth](#memberdateofbirth)
- [MemberFirstName](#memberfirstname)
- [MemberGender](#membergender)
- [MemberGroupNumber](#membergroupnumber)
- [MemberId](#memberid)
- [MemberInsuranceIdentifier](#memberinsuranceidentifier)
- [MemberLastName](#memberlastname)
- [MemberPrimaryPlanId](#memberprimaryplanid)
- [MemberPrognosis](#memberprognosis)
- [MemberSecondaryPlanId](#membersecondaryplanid)
- [MemberStatusText](#memberstatustext)
- [MemberVerbalNotificationDateTime](#memberverbalnotificationdatetime)
- [MemberWrittenNotificationDateTime](#memberwrittennotificationdatetime)
- [ModificationDateTime](#modificationdatetime)
- [ModifiedLengthOfStayDayQuantity](#modifiedlengthofstaydayquantity)
- [ModifiedLevelOfCare](#modifiedlevelofcare)
- [Name](#name)
- [NextReviewDateTime](#nextreviewdatetime)
- [NursingHomeResidentialStatus](#nursinghomeresidentialstatus)
- [OriginalDenialMedicalDirectorId](#originaldenialmedicaldirectorid)
- [ParProvider](#parprovider)
- [PlaceOfServiceId](#placeofserviceid)
- [PractitionerContactDateTime](#practitionercontactdatetime)
- [PriorDischargeStatus](#priordischargestatus)
- [ReceivedDateTime](#receiveddatetime)
- [ReconsiderationDenialNotificationDate](#reconsiderationdenialnotificationdate)
- [ReconsiderationDenialNotificationTime](#reconsiderationdenialnotificationtime)
- [ReferenceCareRequestCaseId](#referencecarerequestcaseid)
- [ReferenceCaseNumberText](#referencecasenumbertext)
- [ReferenceCaseRelationType](#referencecaserelationtype)
- [ReopenDecisionDateTimeTime](#reopendecisiondatetimetime)
- [ReopenedById](#reopenedbyid)
- [ReopenedDateTime](#reopeneddatetime)
- [ReopenReasonDescription](#reopenreasondescription)
- [ReopenReasonID](#reopenreasonid)
- [ReopenRequestOutcomeId](#reopenrequestoutcomeid)
- [ReopenRequestType](#reopenrequesttype)
- [RequestDueDateTime](#requestduedatetime)
- [RequestedDateTime](#requesteddatetime)
- [RequestedLengthOfStayDayQuantity](#requestedlengthofstaydayquantity)
- [RequestedLevelOfCareID](#requestedlevelofcareid)
- [RequesterType](#requestertype)
- [RequestExtensionReasonText](#requestextensionreasontext)
- [RequestExtnDecisionDate](#requestextndecisiondate)
- [RequestingPractitionerId](#requestingpractitionerid)
- [RequestingPractitionerLicenseID](#requestingpractitionerlicenseid)
- [RequestingPractitionerObject](#requestingpractitionerobject)
- [RequestingPractitionerSpecialty](#requestingpractitionerspecialty)
- [RequestOutcomeDescText](#requestoutcomedesctext)
- [RequestOutcomeType](#requestoutcometype)
- [RequestPrctnrWrittenNtfyDateTime](#requestprctnrwrittenntfydatetime)
- [RequestType](#requesttype)
- [ResolutionDateTime](#resolutiondatetime)
- [ResolutionDescriptionText](#resolutiondescriptiontext)
- [ResolutionLetterSentDateTime](#resolutionlettersentdatetime)
- [ResolutionNotesText](#resolutionnotestext)
- [ReviewDateTime](#reviewdatetime)
- [RootCauseNotesText](#rootcausenotestext)
- [RqstPrctnrVerbalNtfyDateTime](#rqstprctnrverbalntfydatetime)
- [ScheduledAdmissionDateTime](#scheduledadmissiondatetime)
- [ScheduledDischargeDateTime](#scheduleddischargedatetime)
- [ServiceDate](#servicedate)
- [ServiceLevelType](#serviceleveltype)
- [ServiceTypeText](#servicetypetext)
- [ServicingFacilityId](#servicingfacilityid)
- [ServicingFacilityObject](#servicingfacilityobject)
- [ServicingPractitionerId](#servicingpractitionerid)
- [ServicingPractitionerLicense](#servicingpractitionerlicense)
- [ServicingPractitionerObject](#servicingpractitionerobject)
- [ServicingPractitionerSpecialty](#servicingpractitionerspecialty)
- [SubscriberMemberIdentifierText](#subscribermemberidentifiertext)
- [TotalAmbulanceTransportDistanceNumber](#totalambulancetransportdistancenumber)
- [UnitofMeasureId](#unitofmeasureid)

### AcknowledgementLetterSentDateTime

- **Field API Name:** `ssot__AcknowledgementLetterSentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the acknowledgement letter sent date time.

### ActualAdmissionDateTime

- **Field API Name:** `ssot__ActualAdmissionDateTime__c`
- **Data Type:** DATETIME
- **Description:** Actual admission date and time for the patient.

### ActualDischargeDateTime

- **Field API Name:** `ssot__ActualDischargeDateTime__c`
- **Data Type:** DATETIME
- **Description:** Actual discharge date and time for the patient.

### AdmissionNotesText

- **Field API Name:** `ssot__AdmissionNotesText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the admission notes text.

### AdmissionSourceID

- **Field API Name:** `ssot__AdmissionSourceID__c`
- **Data Type:** TEXT
- **Description:** Where the patient was admitted from, for example, a clinic or an emergency room. Maximum size is 36 characters.

### AdmissionTypeID

- **Field API Name:** `ssot__AdmissionTypeID__c`
- **Data Type:** TEXT
- **Description:** Type of admission, for example, emergency or elective. Maximum size is 36 characters.

### AmbulanceTransportReason

- **Field API Name:** `ssot__AmbulanceTransportReason__c`
- **Data Type:** TEXT
- **Description:** Reason for ambulance transport. Maximum size is 36 characters.

### AmbulanceTransportType

- **Field API Name:** `ssot__AmbulanceTransportType__c`
- **Data Type:** TEXT
- **Description:** Type of ambulance transport. Maximum size is 36 characters.

### AorReceivedDateTime

- **Field API Name:** `ssot__AorReceivedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the aor received date time.

### AorRequestedDateTime

- **Field API Name:** `ssot__AorRequestedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the aor requested date time.

### AppealEffectuationDateTime

- **Field API Name:** `ssot__AppealEffectuationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The effective date of the outcome of the appeal request. For example, if a claim was successfully appealed, this field displays the date when the claim was paid.

### AppealRequestReasonType

- **Field API Name:** `ssot__AppealRequestReasonType__c`
- **Data Type:** TEXT
- **Description:** The type of reason associated with the appeal request.

### AppointedRepresentativeId

- **Field API Name:** `ssot__AppointedRepresentativeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the appointed representative for the member.

### AppointedRepVerbalContactDateTime

- **Field API Name:** `ssot__AppointedRepVerbalContactDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the appointed rep verbal contact date time.

### AppointedRepWrittenContactDateTime

- **Field API Name:** `ssot__AppointedRepWrittenContactDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the appointed rep written contact date time.

### ApprovedLengthOfStayDayQuantity

- **Field API Name:** `ssot__ApprovedLengthOfStayDayQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Approved number of days for the admission.

### ApprovedLevelOfCare

- **Field API Name:** `ssot__ApprovedLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The approved level of care for the patient. For example, Hospital-ObservatonorSNF-Rehabilitation.

### AuthorizationReferenceIdentifier

- **Field API Name:** `ssot__AuthorizationReferenceIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the authorization request.

### CareRequestCaseId

- **Field API Name:** `ssot__CareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** The case related to the care request.

### CareRequestQuantityType

- **Field API Name:** `ssot__CareRequestQuantityType__c`
- **Data Type:** TEXT
- **Description:** Quantity type for the request such as days, units, or visits. Maximum size is 36 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimNumberText

- **Field API Name:** `ssot__ClaimNumberText__c`
- **Data Type:** TEXT
- **Description:** Claim number for the medical service or medication, if one exists. Maximum size is 255 characters.

### ClinicalCaseType

- **Field API Name:** `ssot__ClinicalCaseType__c`
- **Data Type:** TEXT
- **Description:** The clinical case type for the patient. For example, High Risk Fall or Adult Diabetes.

### CoveragePlanType

- **Field API Name:** `CoveragePlanType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the coverage plan type.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CriteriaMet

- **Field API Name:** `ssot__CriteriaMet__c`
- **Data Type:** TEXT
- **Description:** Whether criteria for care was met.

### CumulativeLengthOfStayDays

- **Field API Name:** `ssot__CumulativeLengthOfStayDays__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the cumulative length of stay days. Do not include currency symbols or commas.

### CurrentLevelOfCare

- **Field API Name:** `ssot__CurrentLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The level of care that the patient is receiving.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DecisionDateTime

- **Field API Name:** `ssot__DecisionDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date by which the decision must be made for the request.

### DecisionDaysRemainingQuantity

- **Field API Name:** `ssot__DecisionDaysRemainingQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of days remaining for a decision or resolution.

### DecisionLetterText

- **Field API Name:** `ssot__DecisionLetterText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the decision letter text.

### DecisionNotesText

- **Field API Name:** `ssot__DecisionNotesText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the decision notes text.

### DecisionReason

- **Field API Name:** `ssot__DecisionReason__c`
- **Data Type:** TEXT
- **Description:** The reason for the decision.

### DecisionReasonDescriptionText

- **Field API Name:** `ssot__DecisionReasonDescriptionText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the decision reason description text.

### DeniedLengthOfStayDayQuantity

- **Field API Name:** `ssot__DeniedLengthOfStayDayQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of days denied for the admission.

### DeniedLevelOfCare

- **Field API Name:** `ssot__DeniedLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The level of care denied for the patient.

### DispositionNotesText

- **Field API Name:** `ssot__DispositionNotesText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the disposition notes text.

### DocAttachmentStatus

- **Field API Name:** `ssot__DocAttachmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a clinical document upload. Possible values are: - Complete - Incomplete Maximum size is 255 characters.

### EffectiveFromDateTime

- **Field API Name:** `ssot__EffectiveFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date for an effective-date range.

### EffectiveToDateTime

- **Field API Name:** `ssot__EffectiveToDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date for an effective-date range.

### ExpirationDateTime

- **Field API Name:** `ssot__ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the expiration date time.

### ExtensionRequestReceivedDateTime

- **Field API Name:** `ssot__ExtensionRequestReceivedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the extension request received date time.

### ExternalComplaintIdentifierText

- **Field API Name:** `ssot__ExternalComplaintIdentifierText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external complaint identifier text.

### FacilityRecordNumber

- **Field API Name:** `ssot__FacilityRecordNumber__c`
- **Data Type:** TEXT
- **Description:** The medical record number used to identify a patient.

### FacilityRoomBedType

- **Field API Name:** `ssot__FacilityRoomBedType__c`
- **Data Type:** TEXT
- **Description:** Type of facility bed for the patient.

### FacilityRoomNumber

- **Field API Name:** `ssot__FacilityRoomNumber__c`
- **Data Type:** TEXT
- **Description:** The facility room number for the patient.

### FinalLevelOfCare

- **Field API Name:** `ssot__FinalLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The final level of care the patient.

### FirstReviewerId

- **Field API Name:** `ssot__FirstReviewerId__c`
- **Data Type:** TEXT
- **Description:** The name of the person who reviewed the request.

### FirstReviewerNotesText

- **Field API Name:** `ssot__FirstReviewerNotesText__c`
- **Data Type:** TEXT
- **Description:** Notes from the first reviewer related to the case. Maximum size is 255 characters.

### GeneralPractitionerId

- **Field API Name:** `ssot__GeneralPractitionerId__c`
- **Data Type:** TEXT
- **Description:** The member's primary or general care practitioner.

### GeneralPractitionerObject

- **Field API Name:** `ssot__GeneralPractitionerObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the General Practitioner field record.

### GenlPrctnrVerbalNtfyDateTime

- **Field API Name:** `ssot__GenlPrctnrVerbalNtfyDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the primary care practitioner was verbally notified of the decision.

### GenlPrctnrWrittenNtfyDateTime

- **Field API Name:** `ssot__GenlPrctnrWrittenNtfyDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the primary care practitioner was notified of the decision by written correspondence.

### GrievanceType

- **Field API Name:** `ssot__GrievanceType__c`
- **Data Type:** TEXT
- **Description:** The type of grievance.

### HealthPlanSubscriberId

- **Field API Name:** `ssot__HealthPlanSubscriberId__c`
- **Data Type:** TEXT
- **Description:** Identifier for the person who has subscribed to the health plan. This is a One to One (1:1) relationship field. CareRequests is the relationship name and Account is the referenced object. Maximum size is 36 characters.

### HomeHealthCertificationEndDate

- **Field API Name:** `ssot__HomeHealthCertificationEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Certification end date for home health care.

### HomeHealthCertificationStartDate

- **Field API Name:** `ssot__HomeHealthCertificationStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Certification start date for home health care.

### HomeHealthStartDate

- **Field API Name:** `ssot__HomeHealthStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date that home health services are scheduled or anticipated to start.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this CareRequest record. Maximum size is 36 characters.

### IndependentReviewDeterminationDate

- **Field API Name:** `ssot__IndependentReviewDeterminationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the determination was made by the independent review.

### IndependentReviewDeterminationText

- **Field API Name:** `ssot__IndependentReviewDeterminationText__c`
- **Data Type:** TEXT
- **Description:** The determination made by the independent review. Possible values are: - Other - Overturned - Upheld Maximum size is 255 characters.

### IndependentReviewSubmissionDateTime

- **Field API Name:** `ssot__IndependentReviewSubmissionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the review request was submitted for independent review.

### InfoReceivedDateTime

- **Field API Name:** `ssot__InfoReceivedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the info received date time.

### InfoRequestedDateTime

- **Field API Name:** `ssot__InfoRequestedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the info requested date time.

### InitialDenialNotificationDate

- **Field API Name:** `ssot__InitialDenialNotificationDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of initial denial notification.

### InitialDenialNotificationTime

- **Field API Name:** `ssot__InitialDenialNotificationTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the initial care request was denied.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsExtendedRequest

- **Field API Name:** `ssot__IsExtendedRequest__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a request was extended.

### IsIndependentReviewRequired

- **Field API Name:** `ssot__IsIndependentReviewRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Does this care request requires an independent review.

### IsMedicareCoverage

- **Field API Name:** `ssot__IsMedicareCoverage__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the member has Medicare coverage.

### IsParticipatingProvider

- **Field API Name:** `ssot__IsParticipatingProvider__c`
- **Data Type:** BOOLEAN
- **Description:** Indicator of whether this provider has entered into an agreement with the insurance carrier.

### IsReadmission

- **Field API Name:** `ssot__IsReadmission__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the care request is for a readmission.

### IsServiceOrMedicationReceived

- **Field API Name:** `ssot__IsServiceOrMedicationReceived__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the member has already received the medial service or medication.

### KQ_CareRequestCaseId

- **Field API Name:** `KQ_CareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestCaseId

### KQ_FirstReviewerId

- **Field API Name:** `KQ_FirstReviewerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FirstReviewerId

### KQ_GeneralPractitionerId

- **Field API Name:** `KQ_GeneralPractitionerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GeneralPractitionerId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicalDirectorId

- **Field API Name:** `KQ_MedicalDirectorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicalDirectorId

### KQ_MemberAccountId

- **Field API Name:** `KQ_MemberAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberAccountId

### KQ_MemberId

- **Field API Name:** `KQ_MemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberId

### KQ_MemberPrimaryPlanId

- **Field API Name:** `KQ_MemberPrimaryPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberPrimaryPlanId

### KQ_MemberSecondaryPlanId

- **Field API Name:** `KQ_MemberSecondaryPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberSecondaryPlanId

### KQ_OriginalDenialMedicalDirectorId

- **Field API Name:** `KQ_OriginalDenialMedicalDirectorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalDenialMedicalDirectorId

### KQ_PlaceOfServiceId

- **Field API Name:** `KQ_PlaceOfServiceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PlaceOfServiceId

### KQ_ReferenceCareRequestCaseId

- **Field API Name:** `KQ_ReferenceCareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceCareRequestCaseId

### KQ_ReopenedById

- **Field API Name:** `KQ_ReopenedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReopenedById

### KQ_RequestingPractitionerId

- **Field API Name:** `KQ_RequestingPractitionerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestingPractitionerId

### KQ_RequestingPractitionerSpecialty

- **Field API Name:** `KQ_RequestingPractitionerSpecialty__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestingPractitionerSpecialty

### KQ_ServicingFacilityId

- **Field API Name:** `KQ_ServicingFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicingFacilityId

### KQ_ServicingPractitionerId

- **Field API Name:** `KQ_ServicingPractitionerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicingPractitionerId

### KQ_ServicingPractitionerSpecialty

- **Field API Name:** `KQ_ServicingPractitionerSpecialty__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicingPractitionerSpecialty

### KQ_UnitofMeasureId

- **Field API Name:** `KQ_UnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitofMeasureId

### MedicalDirectorId

- **Field API Name:** `ssot__MedicalDirectorId__c`
- **Data Type:** TEXT
- **Description:** The name of the medical director who reviewed the request.

### MedicalDirectorNotesText

- **Field API Name:** `ssot__MedicalDirectorNotesText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the medical director notes text.

### MemberAccountId

- **Field API Name:** `ssot__MemberAccountId__c`
- **Data Type:** TEXT
- **Description:** Required. This is a One to One (1:1) relationship field. CareRequests is the relationship name and Account is the referenced object. Maximum size is 15 characters.

### MemberConditionText

- **Field API Name:** `ssot__MemberConditionText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the member condition text.

### MemberContactDateTime

- **Field API Name:** `ssot__MemberContactDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the member was contacted.

### MemberDateOfBirth

- **Field API Name:** `ssot__MemberDateOfBirth__c`
- **Data Type:** DATEONLY
- **Description:** Date of birth of the member.

### MemberFirstName

- **Field API Name:** `ssot__MemberFirstName__c`
- **Data Type:** TEXT
- **Description:** First name of the member.

### MemberGender

- **Field API Name:** `ssot__MemberGender__c`
- **Data Type:** TEXT
- **Description:** Gender of the member.

### MemberGroupNumber

- **Field API Name:** `ssot__MemberGroupNumber__c`
- **Data Type:** TEXT
- **Description:** Insurance group number for the member.

### MemberId

- **Field API Name:** `ssot__MemberId__c`
- **Data Type:** TEXT
- **Description:** The insurance identifier for the member.

### MemberInsuranceIdentifier

- **Field API Name:** `ssot__MemberInsuranceIdentifier__c`
- **Data Type:** TEXT
- **Description:** Insurance identification number for the member.

### MemberLastName

- **Field API Name:** `ssot__MemberLastName__c`
- **Data Type:** TEXT
- **Description:** Last name of the member.

### MemberPrimaryPlanId

- **Field API Name:** `ssot__MemberPrimaryPlanId__c`
- **Data Type:** TEXT
- **Description:** The primary insurance plan of a member associated with the care request when the member is insured under multiple plans.

### MemberPrognosis

- **Field API Name:** `ssot__MemberPrognosis__c`
- **Data Type:** TEXT
- **Description:** Indicator of the provider's prognosis for the member.

### MemberSecondaryPlanId

- **Field API Name:** `ssot__MemberSecondaryPlanId__c`
- **Data Type:** TEXT
- **Description:** The secondary insurance plan of a member associated with the care request when the member is insured under multiple plans.

### MemberStatusText

- **Field API Name:** `ssot__MemberStatusText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the member status text.

### MemberVerbalNotificationDateTime

- **Field API Name:** `ssot__MemberVerbalNotificationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the member verbal notification date time.

### MemberWrittenNotificationDateTime

- **Field API Name:** `ssot__MemberWrittenNotificationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the member written notification date time.

### ModificationDateTime

- **Field API Name:** `ssot__ModificationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the modification date time.

### ModifiedLengthOfStayDayQuantity

- **Field API Name:** `ssot__ModifiedLengthOfStayDayQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Modified number of days for the admission.

### ModifiedLevelOfCare

- **Field API Name:** `ssot__ModifiedLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** Modified level of care for the patient.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the care request.

### NextReviewDateTime

- **Field API Name:** `ssot__NextReviewDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the next review date time.

### NursingHomeResidentialStatus

- **Field API Name:** `ssot__NursingHomeResidentialStatus__c`
- **Data Type:** TEXT
- **Description:** Nursing home-resident status at the time of service. Maximum size is 36 characters.

### OriginalDenialMedicalDirectorId

- **Field API Name:** `ssot__OriginalDenialMedicalDirectorId__c`
- **Data Type:** TEXT
- **Description:** The name of the medical director who denied the original request.

### ParProvider

- **Field API Name:** `ssot__ParProvider__c`
- **Data Type:** TEXT
- **Description:** Indicator of whether this provider has entered into an agreement with the insurance carrier.

### PlaceOfServiceId

- **Field API Name:** `ssot__PlaceOfServiceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PractitionerContactDateTime

- **Field API Name:** `ssot__PractitionerContactDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the provider was contacted.

### PriorDischargeStatus

- **Field API Name:** `ssot__PriorDischargeStatus__c`
- **Data Type:** TEXT
- **Description:** Required. Specifies the previous discharge status of the member. Possible values are: - Discharged to court/law enforcement. - Discharged to home with home health. - Discharged to home/self care. - Discharged to hospice care. - Discharged/transferred to LTACC. - Discharged/transferred to Psychiatric facility. - Discharged/transferred to SNF. - Discharged/transferred to other acute care facility. - Expired - Left against medical advice (AMA).  Maximum size is 36 characters.

### ReceivedDateTime

- **Field API Name:** `ssot__ReceivedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the received date time.

### ReconsiderationDenialNotificationDate

- **Field API Name:** `ssot__ReconsiderationDenialNotificationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the reconsidered care request was denied.

### ReconsiderationDenialNotificationTime

- **Field API Name:** `ssot__ReconsiderationDenialNotificationTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the reconsidered care request was denied.

### ReferenceCareRequestCaseId

- **Field API Name:** `ssot__ReferenceCareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** The reference care request case number associated with the care request.

### ReferenceCaseNumberText

- **Field API Name:** `ssot__ReferenceCaseNumberText__c`
- **Data Type:** TEXT
- **Description:** Reference authorization number for an appeal, complaint, or grievance. Maximum size is 255 characters.

### ReferenceCaseRelationType

- **Field API Name:** `ssot__ReferenceCaseRelationType__c`
- **Data Type:** TEXT
- **Description:** The type of reference case that's associated with the care request extension. Possible values are: - Associated Case - Prior Case Maximum size is 255 characters.

### ReopenDecisionDateTimeTime

- **Field API Name:** `ssot__ReopenDecisionDateTimeTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the decision on the reopen request was made.

### ReopenedById

- **Field API Name:** `ssot__ReopenedById__c`
- **Data Type:** TEXT
- **Description:** Care request reopened by.

### ReopenedDateTime

- **Field API Name:** `ssot__ReopenedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the reopened date time.

### ReopenReasonDescription

- **Field API Name:** `ssot__ReopenReasonDescription__c`
- **Data Type:** TEXT
- **Description:** Description of why the request was reopened.

### ReopenReasonID

- **Field API Name:** `ssot__ReopenReasonID__c`
- **Data Type:** TEXT
- **Description:** Reason the request was reopened. Possible values are: - Administrative Error - Original Decision Overturned Maximum size is 36 characters.

### ReopenRequestOutcomeId

- **Field API Name:** `ssot__ReopenRequestOutcomeId__c`
- **Data Type:** TEXT
- **Description:** The result of the reopen request. Possible values are: - Overturned - Upheld Maximum size is 255 characters.

### ReopenRequestType

- **Field API Name:** `ssot__ReopenRequestType__c`
- **Data Type:** TEXT
- **Description:** The type of reopen request. Possible values are: - Peer-to-Peer Review - Reconsideration Maximum size is 36 characters.

### RequestDueDateTime

- **Field API Name:** `ssot__RequestDueDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date the request is due for completion.

### RequestedDateTime

- **Field API Name:** `ssot__RequestedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the requested date time.

### RequestedLengthOfStayDayQuantity

- **Field API Name:** `ssot__RequestedLengthOfStayDayQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Requested number of days for the admission.

### RequestedLevelOfCareID

- **Field API Name:** `ssot__RequestedLevelOfCareID__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the requested level of care id.

### RequesterType

- **Field API Name:** `ssot__RequesterType__c`
- **Data Type:** TEXT
- **Description:** The role of the individual initiating the request.

### RequestExtensionReasonText

- **Field API Name:** `ssot__RequestExtensionReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for requesting the care extension. Maximum size is 255 characters.

### RequestExtnDecisionDate

- **Field API Name:** `ssot__RequestExtnDecisionDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the decision was amde for the request.

### RequestingPractitionerId

- **Field API Name:** `ssot__RequestingPractitionerId__c`
- **Data Type:** TEXT
- **Description:** The Ordering or referring practitioner for the request.

### RequestingPractitionerLicenseID

- **Field API Name:** `ssot__RequestingPractitionerLicenseID__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the requesting practitioner license id.

### RequestingPractitionerObject

- **Field API Name:** `ssot__RequestingPractitionerObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Requesting Practitioner field record.

### RequestingPractitionerSpecialty

- **Field API Name:** `ssot__RequestingPractitionerSpecialty__c`
- **Data Type:** TEXT
- **Description:** The Specialty of the practitioner. For example, Family PracticeorGeneral Surgery.

### RequestOutcomeDescText

- **Field API Name:** `ssot__RequestOutcomeDescText__c`
- **Data Type:** TEXT
- **Description:** The description of the request outcome. Maximum size is 255 characters.

### RequestOutcomeType

- **Field API Name:** `ssot__RequestOutcomeType__c`
- **Data Type:** TEXT
- **Description:** Specifies the outcome of the request. Possible values are: - Overturned - Partially Pending - Partially Upheld - Upheld - Voided - Queued - Complete - Error Maximum size is 255 characters.

### RequestPrctnrWrittenNtfyDateTime

- **Field API Name:** `ssot__RequestPrctnrWrittenNtfyDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date when the provider was notified of the decision by written correspondence.

### RequestType

- **Field API Name:** `ssot__RequestType__c`
- **Data Type:** TEXT
- **Description:** Category type of the request. Possible values are: - Admission Review - Concurrent Review - Health Services Review - Individual - Inpatient - Behavioral Health Review - Inpatient - Physical Health Review - Outpatient - Behavioral Health Review - Outpatient - Physical Health Review - Specialty Care Review Maximum size is 15 characters.

### ResolutionDateTime

- **Field API Name:** `ssot__ResolutionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the resolution date time.

### ResolutionDescriptionText

- **Field API Name:** `ssot__ResolutionDescriptionText__c`
- **Data Type:** TEXT
- **Description:** The description of the care request. Maximum size is 255 characters.

### ResolutionLetterSentDateTime

- **Field API Name:** `ssot__ResolutionLetterSentDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the resolution letter sent date time.

### ResolutionNotesText

- **Field API Name:** `ssot__ResolutionNotesText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the resolution notes text.

### ReviewDateTime

- **Field API Name:** `ssot__ReviewDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time the review was completed.

### RootCauseNotesText

- **Field API Name:** `ssot__RootCauseNotesText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the root cause notes text.

### RqstPrctnrVerbalNtfyDateTime

- **Field API Name:** `ssot__RqstPrctnrVerbalNtfyDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date when the provider was verbally notified of the decision.

### ScheduledAdmissionDateTime

- **Field API Name:** `ssot__ScheduledAdmissionDateTime__c`
- **Data Type:** DATETIME
- **Description:** Anticipated admission date and time for the patient.

### ScheduledDischargeDateTime

- **Field API Name:** `ssot__ScheduledDischargeDateTime__c`
- **Data Type:** DATETIME
- **Description:** Scheduled discharge date and time for the patient.

### ServiceDate

- **Field API Name:** `ssot__ServiceDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when patient received the service.

### ServiceLevelType

- **Field API Name:** `ssot__ServiceLevelType__c`
- **Data Type:** TEXT
- **Description:** The level of service rendered. Maximum size is 36 characters.

### ServiceTypeText

- **Field API Name:** `ssot__ServiceTypeText__c`
- **Data Type:** TEXT
- **Description:** Classification of the type of service. Maximum size is 255 characters.

### ServicingFacilityId

- **Field API Name:** `ssot__ServicingFacilityId__c`
- **Data Type:** TEXT
- **Description:** The Facility where the service is being provided.

### ServicingFacilityObject

- **Field API Name:** `ssot__ServicingFacilityObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the servicing facility field record id.

### ServicingPractitionerId

- **Field API Name:** `ssot__ServicingPractitionerId__c`
- **Data Type:** TEXT
- **Description:** The Practitioner administering the service.

### ServicingPractitionerLicense

- **Field API Name:** `ssot__ServicingPractitionerLicense__c`
- **Data Type:** TEXT
- **Description:** The License type of the practitioner.

### ServicingPractitionerObject

- **Field API Name:** `ssot__ServicingPractitionerObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Servicing Practitioner field record.

### ServicingPractitionerSpecialty

- **Field API Name:** `ssot__ServicingPractitionerSpecialty__c`
- **Data Type:** TEXT
- **Description:** Specialty of the practitioner.

### SubscriberMemberIdentifierText

- **Field API Name:** `ssot__SubscriberMemberIdentifierText__c`
- **Data Type:** TEXT
- **Description:** Member ID for the subscriber. Maximum size is 255 characters.

### TotalAmbulanceTransportDistanceNumber

- **Field API Name:** `ssot__TotalAmbulanceTransportDistanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total distance traveled during ambulance transport.

### UnitofMeasureId

- **Field API Name:** `ssot__UnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the quantity associated with a prior authorization request. This is a One to One (1:1) relationship field. CareRequests is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.
