---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c24549c96a2c2daa839b3689217327cf3d7c4f16337115715fa0e2ebfce2fcf7
title: Care Request Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carerequestitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a849882d19be19b611fe0c551f0ad8230cc64b479b6a9ef256e0a3cf09d00af1
products:
  - Data 360
---
# Care Request Item DMO

## Object Properties

**Object API Name:** `ssot__CareRequestItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClinicalServiceRequestId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **ClinicalDeterminationReasonId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CareRequestQuantityTypeId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **CareRequestId** has a FOREIGNKEY relationship with the [Care Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdmo-dmo.md) `Id` field.
- **CareRequestCaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ProcedureCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ProcedureCodeSetId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ProcedureCodeId** has a FOREIGNKEY relationship with the [Healthcare Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproceduredmo-dmo.md) `Id` field.
- **ModifierCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ModifierCodeSetId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ModifiedProcedureCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ModifiedProcedureCodeSetId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ModifiedProcedureCodeId** has a FOREIGNKEY relationship with the [Healthcare Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproceduredmo-dmo.md) `Id` field.
- **ReasonCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ReasonCodeId** has a FOREIGNKEY relationship with the [Care Request Diagnosis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdiagnosisdmo-dmo.md) `Id` field.
- **TransportLocationId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **ServicingFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **ContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.
- **ServicingProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ServicingFacilityId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **ReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [AmbulanceTransportDistanceNumber](#ambulancetransportdistancenumber)
- [AmbulanceTransportReason](#ambulancetransportreason)
- [AmbulanceTransportType](#ambulancetransporttype)
- [ApprovedLengthOfStayDayQuantity](#approvedlengthofstaydayquantity)
- [ApprovedLevelOfCare](#approvedlevelofcare)
- [ApprovedServiceEndDate](#approvedserviceenddate)
- [ApprovedServiceStartDate](#approvedservicestartdate)
- [AuthorizationApprovalIdentifier](#authorizationapprovalidentifier)
- [AuthorizationReferenceIdentifier](#authorizationreferenceidentifier)
- [CareRequestCaseId](#carerequestcaseid)
- [CareRequestId](#carerequestid)
- [CareRequestQuantityTypeId](#carerequestquantitytypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalDetermination](#clinicaldetermination)
- [ClinicalDeterminationNotesText](#clinicaldeterminationnotestext)
- [ClinicalDeterminationReasonId](#clinicaldeterminationreasonid)
- [ClinicalServiceRequestId](#clinicalservicerequestid)
- [ContentDocumentId](#contentdocumentid)
- [CurrentLevelOfCare](#currentlevelofcare)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecisionDateTime](#decisiondatetime)
- [DeniedLevelOfCare](#deniedlevelofcare)
- [DeniedServiceCodeDescription](#deniedservicecodedescription)
- [DeniedServiceQuantity](#deniedservicequantity)
- [FreeFormProcedureDescription](#freeformproceduredescription)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareRequestCaseId](#kq_carerequestcaseid)
- [KQ_CareRequestId](#kq_carerequestid)
- [KQ_CareRequestQuantityTypeId](#kq_carerequestquantitytypeid)
- [KQ_ClinicalDeterminationReasonId](#kq_clinicaldeterminationreasonid)
- [KQ_ClinicalServiceRequestId](#kq_clinicalservicerequestid)
- [KQ_ContentDocumentId](#kq_contentdocumentid)
- [KQ_Id](#kq_id)
- [KQ_ModifiedProcedureCodeId](#kq_modifiedprocedurecodeid)
- [KQ_ModifiedProcedureCodeSetId](#kq_modifiedprocedurecodesetid)
- [KQ_ModifierCodeSetId](#kq_modifiercodesetid)
- [KQ_ProcedureCodeId](#kq_procedurecodeid)
- [KQ_ProcedureCodeSetId](#kq_procedurecodesetid)
- [KQ_ReasonCodeId](#kq_reasoncodeid)
- [KQ_ServicingFacilityId](#kq_servicingfacilityid)
- [KQ_ServicingProviderId](#kq_servicingproviderid)
- [KQ_TransportLocationId](#kq_transportlocationid)
- [LengthOfStayDays](#lengthofstaydays)
- [MedicationApprovedQuantityNumber](#medicationapprovedquantitynumber)
- [MedicationRequestDeniedQuantityNumber](#medicationrequestdeniedquantitynumber)
- [MedicationRequestedQuantityNumber](#medicationrequestedquantitynumber)
- [MedicationRequestModifiedQuantityNumber](#medicationrequestmodifiedquantitynumber)
- [ModifiedCodeDescription](#modifiedcodedescription)
- [ModifiedCodeIdentifierText](#modifiedcodeidentifiertext)
- [ModifiedCodeType](#modifiedcodetype)
- [ModifiedCodeTypeIdentifierText](#modifiedcodetypeidentifiertext)
- [ModifiedEffectiveDate](#modifiedeffectivedate)
- [ModifiedEndDate](#modifiedenddate)
- [ModifiedLevelOfCare](#modifiedlevelofcare)
- [ModifiedProcedureCodeId](#modifiedprocedurecodeid)
- [ModifiedProcedureCodeSetId](#modifiedprocedurecodesetid)
- [ModifiedProcedureCodeSetObject](#modifiedprocedurecodesetobject)
- [ModifiedProcedureCodeType](#modifiedprocedurecodetype)
- [ModifiedServiceCodeModifier](#modifiedservicecodemodifier)
- [ModifiedServiceCodeModifier2](#modifiedservicecodemodifier2)
- [ModifiedServiceCodeModifier2Desc](#modifiedservicecodemodifier2desc)
- [ModifiedServiceCodeModifier3Desc](#modifiedservicecodemodifier3desc)
- [ModifiedServiceCodeModifier4](#modifiedservicecodemodifier4)
- [ModifiedServiceCodeModifier4Desc](#modifiedservicecodemodifier4desc)
- [ModifiedServiceCodeModifierDesc](#modifiedservicecodemodifierdesc)
- [ModifiedServiceCodModifier3](#modifiedservicecodmodifier3)
- [ModifierCodeSetId](#modifiercodesetid)
- [ModifierCodeSetObject](#modifiercodesetobject)
- [Name](#name)
- [Priority](#priority)
- [ProcedureCodeId](#procedurecodeid)
- [ProcedureCodeSetId](#procedurecodesetid)
- [ProcedureCodeSetObject](#procedurecodesetobject)
- [ReasonCodeId](#reasoncodeid)
- [ReasonCodeObject](#reasoncodeobject)
- [RequestedLengthOfStayDayQuantity](#requestedlengthofstaydayquantity)
- [RequestedLevelOfCare](#requestedlevelofcare)
- [RequestedQuantity](#requestedquantity)
- [RequestedServiceEndDate](#requestedserviceenddate)
- [RequestedServiceStartDate](#requestedservicestartdate)
- [RequestStatus](#requeststatus)
- [RequestStatusReason](#requeststatusreason)
- [ServiceCategoryCodeText](#servicecategorycodetext)
- [ServiceCategoryText](#servicecategorytext)
- [ServiceCodeType](#servicecodetype)
- [ServiceCodeTypeIdentifier](#servicecodetypeidentifier)
- [ServiceEffectiveDate](#serviceeffectivedate)
- [ServiceEndDate](#serviceenddate)
- [ServicingFacilityId](#servicingfacilityid)
- [ServicingFacilityObject](#servicingfacilityobject)
- [ServicingProviderId](#servicingproviderid)
- [SourceSystemIdentifierText](#sourcesystemidentifiertext)
- [SourceSystemModifiedDate](#sourcesystemmodifieddate)
- [SourceSystemText](#sourcesystemtext)
- [TransportLocationId](#transportlocationid)
- [Type](#type)

### AmbulanceTransportDistanceNumber

- **Field API Name:** `ssot__AmbulanceTransportDistanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the ambulance transport distance number. Do not include currency symbols or commas.

### AmbulanceTransportReason

- **Field API Name:** `ssot__AmbulanceTransportReason__c`
- **Data Type:** TEXT
- **Description:** Reason for ambulance transport.

### AmbulanceTransportType

- **Field API Name:** `ssot__AmbulanceTransportType__c`
- **Data Type:** TEXT
- **Description:** The type of ambulance transport.

### ApprovedLengthOfStayDayQuantity

- **Field API Name:** `ssot__ApprovedLengthOfStayDayQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of days requested for the admission.

### ApprovedLevelOfCare

- **Field API Name:** `ssot__ApprovedLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The approved level of care for the patient.

### ApprovedServiceEndDate

- **Field API Name:** `ssot__ApprovedServiceEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the approved service that the patient received.

### ApprovedServiceStartDate

- **Field API Name:** `ssot__ApprovedServiceStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the approved service that the patient received.

### AuthorizationApprovalIdentifier

- **Field API Name:** `ssot__AuthorizationApprovalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier assigned to the item on approval of the authorization request.

### AuthorizationReferenceIdentifier

- **Field API Name:** `ssot__AuthorizationReferenceIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the authorization reference identifier.

### CareRequestCaseId

- **Field API Name:** `ssot__CareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** The case related to the care request.

### CareRequestId

- **Field API Name:** `ssot__CareRequestId__c`
- **Data Type:** TEXT
- **Description:** The care request for the care request item.

### CareRequestQuantityTypeId

- **Field API Name:** `ssot__CareRequestQuantityTypeId__c`
- **Data Type:** TEXT
- **Description:** Quantity type for the request, such as days, units, or visits. This is a One to One (1:1) relationship field. CareRequestItems is the relationship name and Unit of Measure is the referenced object. Maximum size is 36 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalDetermination

- **Field API Name:** `ssot__ClinicalDetermination__c`
- **Data Type:** TEXT
- **Description:** The clinical determination of the care request.

### ClinicalDeterminationNotesText

- **Field API Name:** `ssot__ClinicalDeterminationNotesText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the clinical determination notes text.

### ClinicalDeterminationReasonId

- **Field API Name:** `ssot__ClinicalDeterminationReasonId__c`
- **Data Type:** TEXT
- **Description:** The reason for the clinical determination.

### ClinicalServiceRequestId

- **Field API Name:** `ssot__ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** The clinical service request associated with the care request item.

### ContentDocumentId

- **Field API Name:** `ssot__ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** The content document that's attached to the reviewer note.

### CurrentLevelOfCare

- **Field API Name:** `ssot__CurrentLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The level of care the patient is receiving.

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
- **Description:** The date and time when the last decision was made for this care request item.

### DeniedLevelOfCare

- **Field API Name:** `ssot__DeniedLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The level of care denied for the patient.

### DeniedServiceCodeDescription

- **Field API Name:** `ssot__DeniedServiceCodeDescription__c`
- **Data Type:** TEXT
- **Description:** Description of the denied service code.

### DeniedServiceQuantity

- **Field API Name:** `ssot__DeniedServiceQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of the denied service.

### FreeFormProcedureDescription

- **Field API Name:** `ssot__FreeFormProcedureDescription__c`
- **Data Type:** TEXT
- **Description:** Free-form description of the procedure.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareRequestItem record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareRequestCaseId

- **Field API Name:** `KQ_CareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestCaseId

### KQ_CareRequestId

- **Field API Name:** `KQ_CareRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestId

### KQ_CareRequestQuantityTypeId

- **Field API Name:** `KQ_CareRequestQuantityTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestQuantityTypeId

### KQ_ClinicalDeterminationReasonId

- **Field API Name:** `KQ_ClinicalDeterminationReasonId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalDeterminationReasonId

### KQ_ClinicalServiceRequestId

- **Field API Name:** `KQ_ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalServiceRequestId

### KQ_ContentDocumentId

- **Field API Name:** `KQ_ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentDocumentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ModifiedProcedureCodeId

- **Field API Name:** `KQ_ModifiedProcedureCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ModifiedProcedureCodeId

### KQ_ModifiedProcedureCodeSetId

- **Field API Name:** `KQ_ModifiedProcedureCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ModifiedProcedureCodeSetId

### KQ_ModifierCodeSetId

- **Field API Name:** `KQ_ModifierCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ModifierCodeSetId

### KQ_ProcedureCodeId

- **Field API Name:** `KQ_ProcedureCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProcedureCodeId

### KQ_ProcedureCodeSetId

- **Field API Name:** `KQ_ProcedureCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProcedureCodeSetId

### KQ_ReasonCodeId

- **Field API Name:** `KQ_ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonCodeId

### KQ_ServicingFacilityId

- **Field API Name:** `KQ_ServicingFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicingFacilityId

### KQ_ServicingProviderId

- **Field API Name:** `KQ_ServicingProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicingProviderId

### KQ_TransportLocationId

- **Field API Name:** `KQ_TransportLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TransportLocationId

### LengthOfStayDays

- **Field API Name:** `ssot__LengthOfStayDays__c`
- **Data Type:** DOUBLE
- **Description:** The number of days a patient is admitted.

### MedicationApprovedQuantityNumber

- **Field API Name:** `ssot__MedicationApprovedQuantityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The approved quantity of the care item.

### MedicationRequestDeniedQuantityNumber

- **Field API Name:** `ssot__MedicationRequestDeniedQuantityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Quantity of medication requested that was denied.

### MedicationRequestedQuantityNumber

- **Field API Name:** `ssot__MedicationRequestedQuantityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of the item that is requested.

### MedicationRequestModifiedQuantityNumber

- **Field API Name:** `ssot__MedicationRequestModifiedQuantityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The modified quantity of requested care.

### ModifiedCodeDescription

- **Field API Name:** `ssot__ModifiedCodeDescription__c`
- **Data Type:** TEXT
- **Description:** Description of the modified service code.

### ModifiedCodeIdentifierText

- **Field API Name:** `ssot__ModifiedCodeIdentifierText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the modified code identifier text.

### ModifiedCodeType

- **Field API Name:** `ssot__ModifiedCodeType__c`
- **Data Type:** TEXT
- **Description:** Code type for the modified service.

### ModifiedCodeTypeIdentifierText

- **Field API Name:** `ssot__ModifiedCodeTypeIdentifierText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the modified code type identifier text.

### ModifiedEffectiveDate

- **Field API Name:** `ssot__ModifiedEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Effective date for the modified service.

### ModifiedEndDate

- **Field API Name:** `ssot__ModifiedEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Termination date for the modified service.

### ModifiedLevelOfCare

- **Field API Name:** `ssot__ModifiedLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The modified level of care for the patient.

### ModifiedProcedureCodeId

- **Field API Name:** `ssot__ModifiedProcedureCodeId__c`
- **Data Type:** TEXT
- **Description:** The code for the modified service, drug, or equipment. ModifiedProcedureCodeId is deprecated in a future release, so use ModifiedProcedureCodeSetId instead.

### ModifiedProcedureCodeSetId

- **Field API Name:** `ssot__ModifiedProcedureCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The code set for the modified service, drug, or device associated with the care request item.

### ModifiedProcedureCodeSetObject

- **Field API Name:** `ssot__ModifiedProcedureCodeSetObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Modified Procedure Code Set field record.

### ModifiedProcedureCodeType

- **Field API Name:** `ssot__ModifiedProcedureCodeType__c`
- **Data Type:** TEXT
- **Description:** Rereference to modified procedure code type.

### ModifiedServiceCodeModifier

- **Field API Name:** `ssot__ModifiedServiceCodeModifier__c`
- **Data Type:** TEXT
- **Description:** Modifier for the service code.

### ModifiedServiceCodeModifier2

- **Field API Name:** `ssot__ModifiedServiceCodeModifier2__c`
- **Data Type:** TEXT
- **Description:** Second modifier for service code.

### ModifiedServiceCodeModifier2Desc

- **Field API Name:** `ssot__ModifiedServiceCodeModifier2Desc__c`
- **Data Type:** TEXT
- **Description:** Description of the second modifier for the service code.

### ModifiedServiceCodeModifier3Desc

- **Field API Name:** `ssot__ModifiedServiceCodeModifier3Desc__c`
- **Data Type:** TEXT
- **Description:** Description of the third modifier for the service code.

### ModifiedServiceCodeModifier4

- **Field API Name:** `ssot__ModifiedServiceCodeModifier4__c`
- **Data Type:** TEXT
- **Description:** Fourth modifier for service code.

### ModifiedServiceCodeModifier4Desc

- **Field API Name:** `ssot__ModifiedServiceCodeModifier4Desc__c`
- **Data Type:** TEXT
- **Description:** Description of the fourth modifier for the service code.

### ModifiedServiceCodeModifierDesc

- **Field API Name:** `ssot__ModifiedServiceCodeModifierDesc__c`
- **Data Type:** TEXT
- **Description:** Description of the modifier for the service code.

### ModifiedServiceCodModifier3

- **Field API Name:** `ssot__ModifiedServiceCodModifier3__c`
- **Data Type:** TEXT
- **Description:** Third modifier for service code.

### ModifierCodeSetId

- **Field API Name:** `ssot__ModifierCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The modifier code set for the service code associated with the care request item.

### ModifierCodeSetObject

- **Field API Name:** `ssot__ModifierCodeSetObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the modifier code set record id.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** ID of the service code.

### Priority

- **Field API Name:** `ssot__Priority__c`
- **Data Type:** TEXT
- **Description:** The priority of the authorization for the requested item.

### ProcedureCodeId

- **Field API Name:** `ssot__ProcedureCodeId__c`
- **Data Type:** TEXT
- **Description:** The code for the service, drug, or equipment. ProcedureCodeId is deprecated in a future release, so use ProcedureCodeSetId instead.

### ProcedureCodeSetId

- **Field API Name:** `ssot__ProcedureCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The code set for the service, drug, or device associated with the care request item.

### ProcedureCodeSetObject

- **Field API Name:** `ssot__ProcedureCodeSetObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the procedure code set field record.

### ReasonCodeId

- **Field API Name:** `ssot__ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The reason for requesting the item.

### ReasonCodeObject

- **Field API Name:** `ssot__ReasonCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the reason code field record.

### RequestedLengthOfStayDayQuantity

- **Field API Name:** `ssot__RequestedLengthOfStayDayQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of days requested for the admission.

### RequestedLevelOfCare

- **Field API Name:** `ssot__RequestedLevelOfCare__c`
- **Data Type:** TEXT
- **Description:** The requested level of care for the patient.

### RequestedQuantity

- **Field API Name:** `RequestedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### RequestedServiceEndDate

- **Field API Name:** `ssot__RequestedServiceEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the requested service.

### RequestedServiceStartDate

- **Field API Name:** `ssot__RequestedServiceStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the requested service.

### RequestStatus

- **Field API Name:** `ssot__RequestStatus__c`
- **Data Type:** TEXT
- **Description:** The authorization status of this service. Maximum size is 36 characters.

### RequestStatusReason

- **Field API Name:** `ssot__RequestStatusReason__c`
- **Data Type:** TEXT
- **Description:** Reason for the authorization status of this service. Maximum size is 36 characters.

### ServiceCategoryCodeText

- **Field API Name:** `ssot__ServiceCategoryCodeText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service category code text.

### ServiceCategoryText

- **Field API Name:** `ssot__ServiceCategoryText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service category text.

### ServiceCodeType

- **Field API Name:** `ssot__ServiceCodeType__c`
- **Data Type:** TEXT
- **Description:** Code type for the service.

### ServiceCodeTypeIdentifier

- **Field API Name:** `ssot__ServiceCodeTypeIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the code type for the service.

### ServiceEffectiveDate

- **Field API Name:** `ssot__ServiceEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Effective date for the service.

### ServiceEndDate

- **Field API Name:** `ssot__ServiceEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Termination date for the service.

### ServicingFacilityId

- **Field API Name:** `ssot__ServicingFacilityId__c`
- **Data Type:** TEXT
- **Description:** The facility where a patient receives service of the requested item.

### ServicingFacilityObject

- **Field API Name:** `ssot__ServicingFacilityObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the servicing facility field record.

### ServicingProviderId

- **Field API Name:** `ssot__ServicingProviderId__c`
- **Data Type:** TEXT
- **Description:** The healthcare provider who provides the service of the requested item.

### SourceSystemIdentifierText

- **Field API Name:** `ssot__SourceSystemIdentifierText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source system identifier text.

### SourceSystemModifiedDate

- **Field API Name:** `ssot__SourceSystemModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which this care request item was last updated on the source system.

### SourceSystemText

- **Field API Name:** `ssot__SourceSystemText__c`
- **Data Type:** TEXT
- **Description:** System from which the request was sourced. Maximum size is 255 characters.

### TransportLocationId

- **Field API Name:** `ssot__TransportLocationId__c`
- **Data Type:** TEXT
- **Description:** The destination location for ambulance transport.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of item request. Possible values are: - Filler Order - Instance Order - Option - Order - Original Order - Plan - Proposal - Reflex Order Maximum size is 15 characters
