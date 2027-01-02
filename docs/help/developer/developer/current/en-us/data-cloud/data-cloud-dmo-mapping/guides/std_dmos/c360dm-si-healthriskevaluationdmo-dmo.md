---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34b42b8e87d1ca18d989d1c811b9475605b6bec68a7d5da020f3026a8e482915
title: Health Risk Evaluation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthriskevaluationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthriskevaluationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 047ce75d7c510e5ca3d5c0fd2daff834bbc49c76d4cdddbe615e4cecd980f328
products:
  - Data 360
---
# Health Risk Evaluation DMO

Represents an evaluation of health risk for a subject.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HealthRiskEvaluation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubjectReferenceRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EvaluatorAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **EvaluatorIndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EvalulatorHealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **EvaluatorHlthcrPractnFacilityId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **MethodCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **MethodCodeSetBundleId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **PrimaryHealthConditionId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **AssessmentReferenceRecordId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.
- **DiseaseInvestigationReferenceRecordId** has a FOREIGNKEY relationship with the [Disease Investigation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diseaseinvestigationdmo-dmo.md) `Id` field.
- **TypeCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **TypeCodeSetBundleId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [AssessmentReferenceRecordId](#assessmentreferencerecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiseaseInvestigationReferenceRecordId](#diseaseinvestigationreferencerecordid)
- [EndDateTime](#enddatetime)
- [EvaluatorAccountId](#evaluatoraccountid)
- [EvaluatorHlthcrPractnFacilityId](#evaluatorhlthcrpractnfacilityid)
- [EvaluatorIndividualId](#evaluatorindividualid)
- [EvalulatorHealthcareProviderId](#evalulatorhealthcareproviderid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentReferenceRecordId](#kq_assessmentreferencerecordid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_DiseaseInvestigationReferenceRecordId](#kq_diseaseinvestigationreferencerecordid)
- [KQ_EvaluatorAccountId](#kq_evaluatoraccountid)
- [KQ_EvaluatorHlthcrPractnFacilityId](#kq_evaluatorhlthcrpractnfacilityid)
- [KQ_EvaluatorIndividualId](#kq_evaluatorindividualid)
- [KQ_EvalulatorHealthcareProviderId](#kq_evalulatorhealthcareproviderid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_MethodCodeSetBundleId](#kq_methodcodesetbundleid)
- [KQ_MethodCodeSetId](#kq_methodcodesetid)
- [KQ_PrimaryHealthConditionId](#kq_primaryhealthconditionid)
- [KQ_SubjectReferenceRecordId](#kq_subjectreferencerecordid)
- [KQ_TypeCodeSetBundleId](#kq_typecodesetbundleid)
- [KQ_TypeCodeSetId](#kq_typecodesetid)
- [MethodCodeSetBundleId](#methodcodesetbundleid)
- [MethodCodeSetId](#methodcodesetid)
- [PrimaryHealthConditionId](#primaryhealthconditionid)
- [RiskMitigationInfoText](#riskmitigationinfotext)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [SubjectReferenceObject](#subjectreferenceobject)
- [SubjectReferenceRecordId](#subjectreferencerecordid)
- [TypeCodeSetBundleId](#typecodesetbundleid)
- [TypeCodeSetId](#typecodesetid)

### AssessmentReferenceRecordId

- **Field API Name:** `AssessmentReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The assessment associated with the health risk evaluation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The clinical encounter associated with the health risk evaluation.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiseaseInvestigationReferenceRecordId

- **Field API Name:** `DiseaseInvestigationReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The disease investigation associated with the health risk evaluation.

### EndDateTime

- **Field API Name:** `EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the evaluation ended.

### EvaluatorAccountId

- **Field API Name:** `EvaluatorAccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the health risk evaluation.

### EvaluatorHlthcrPractnFacilityId

- **Field API Name:** `EvaluatorHlthcrPractnFacilityId__c`
- **Data Type:** TEXT
- **Description:** The healthcare practitioner facility associated with the health risk evaluation.

### EvaluatorIndividualId

- **Field API Name:** `EvaluatorIndividualId__c`
- **Data Type:** TEXT
- **Description:** The individual associated with the health risk evaluation.

### EvalulatorHealthcareProviderId

- **Field API Name:** `EvalulatorHealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** The healthcare provider associated with the health risk evaluation.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The individual associated with the health risk evaluation.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentReferenceRecordId

- **Field API Name:** `KQ_AssessmentReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentReferenceRecordId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_DiseaseInvestigationReferenceRecordId

- **Field API Name:** `KQ_DiseaseInvestigationReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiseaseInvestigationReferenceRecordId

### KQ_EvaluatorAccountId

- **Field API Name:** `KQ_EvaluatorAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EvaluatorAccountId

### KQ_EvaluatorHlthcrPractnFacilityId

- **Field API Name:** `KQ_EvaluatorHlthcrPractnFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EvaluatorHlthcrPractnFacilityId

### KQ_EvaluatorIndividualId

- **Field API Name:** `KQ_EvaluatorIndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EvaluatorIndividualId

### KQ_EvalulatorHealthcareProviderId

- **Field API Name:** `KQ_EvalulatorHealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EvalulatorHealthcareProviderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_MethodCodeSetBundleId

- **Field API Name:** `KQ_MethodCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MethodCodeSetBundleId

### KQ_MethodCodeSetId

- **Field API Name:** `KQ_MethodCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MethodCodeSetId

### KQ_PrimaryHealthConditionId

- **Field API Name:** `KQ_PrimaryHealthConditionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryHealthConditionId

### KQ_SubjectReferenceRecordId

- **Field API Name:** `KQ_SubjectReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectReferenceRecordId

### KQ_TypeCodeSetBundleId

- **Field API Name:** `KQ_TypeCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TypeCodeSetBundleId

### KQ_TypeCodeSetId

- **Field API Name:** `KQ_TypeCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TypeCodeSetId

### MethodCodeSetBundleId

- **Field API Name:** `MethodCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** The code set bundle that represents the method used to evaluate the risk.

### MethodCodeSetId

- **Field API Name:** `MethodCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The code set that represents the method used to evaluate the risk.

### PrimaryHealthConditionId

- **Field API Name:** `PrimaryHealthConditionId__c`
- **Data Type:** TEXT
- **Description:** The health condition that was assessed during the health risk evaluation.

### RiskMitigationInfoText

- **Field API Name:** `RiskMitigationInfoText__c`
- **Data Type:** TEXT
- **Description:** The evaluator's advice to reduce or manage the identified risks.

### StartDateTime

- **Field API Name:** `StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the evaluation started.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the health risk evaluation. Possible values are: amended, appended, cancelled, cannotBeObtained, corrected, enteredInError, final, preliminary, registered, specimenInProcess, unknown. The default value is registered.

### SubjectReferenceObject

- **Field API Name:** `SubjectReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the subject reference record id.

### SubjectReferenceRecordId

- **Field API Name:** `SubjectReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the health risk evaluation.

### TypeCodeSetBundleId

- **Field API Name:** `TypeCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** The code set bundle that represents the type of health risk evaluation.

### TypeCodeSetId

- **Field API Name:** `TypeCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The code set that represents the type of health risk evaluation.
