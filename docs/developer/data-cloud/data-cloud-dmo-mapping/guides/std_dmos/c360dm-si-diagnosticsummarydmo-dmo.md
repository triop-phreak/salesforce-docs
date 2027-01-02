---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7c2c64a1efe611b7ae08201a615cc1c96b2e1fbb38634be48fe5319bcfb1c26
title: Diagnostic Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-diagnosticsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2339ef49319881ab162617f41f86fb7764087df534a919a27b9892828fd7d79f
products:
  - Data 360
---
# Diagnostic Summary DMO

The findings and interpretation of diagnostic tests performed on a patient, device, location, or specimen, identified by a unique record Id.

## Object Properties

**Object API Name:** `ssot__DiagnosticSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BasedOnReferenceId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **CareObservationId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **BasedOnReferenceId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **BasedOnReferenceId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **AuthenticatorId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AuthenticatorId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **AuthenticatorId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AuthenticatorId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **DiagnosticDocumentFormatCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CustodianOrganizationId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **IssuedByHealthcarePerformerId** has a FOREIGNKEY relationship with the [Healthcare Performer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareperformerdmo-dmo.md) `Id` field.
- **InterpretedByHealthcarePerformerId** has a FOREIGNKEY relationship with the [Healthcare Performer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareperformerdmo-dmo.md) `Id` field.
- **DiagnosticSummaryTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DiagnosticSummaryCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DiagnosticDocumentSecurityCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DiagnosticDocumentTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AttachmentLanguage](#attachmentlanguage)
- [AuthenticatorId](#authenticatorid)
- [AuthenticatorObject](#authenticatorobject)
- [BasedOnReferenceId](#basedonreferenceid)
- [BasedOnReferenceObject](#basedonreferenceobject)
- [CareObservationId](#careobservationid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [CustodianOrganizationId](#custodianorganizationid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosticDocumentFormatCodeId](#diagnosticdocumentformatcodeid)
- [DiagnosticDocumentSecurityCodeId](#diagnosticdocumentsecuritycodeid)
- [DiagnosticDocumentTypeCodeId](#diagnosticdocumenttypecodeid)
- [DiagnosticSummaryCategory](#diagnosticsummarycategory)
- [DiagnosticSummaryCodeId](#diagnosticsummarycodeid)
- [DiagnosticSummaryDocumentStage](#diagnosticsummarydocumentstage)
- [DiagnosticSummaryStatus](#diagnosticsummarystatus)
- [DiagnosticSummaryText](#diagnosticsummarytext)
- [DiagnosticSummaryTypeCodeId](#diagnosticsummarytypecodeid)
- [DiagnosticSummaryUsageTypeCode](#diagnosticsummaryusagetypecode)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [Id](#id)
- [Image1Url](#image1url)
- [Image2Url](#image2url)
- [Image3Url](#image3url)
- [Image4Url](#image4url)
- [Image5Url](#image5url)
- [ImageComment1Name](#imagecomment1name)
- [ImageComment2Name](#imagecomment2name)
- [ImageComment3Name](#imagecomment3name)
- [ImageComment4Name](#imagecomment4name)
- [ImageComment5Name](#imagecomment5name)
- [ImageComments1Name](#imagecomments1name)
- [ImageComments2Name](#imagecomments2name)
- [ImageComments3Name](#imagecomments3name)
- [ImageComments4Name](#imagecomments4name)
- [ImageComments5Name](#imagecomments5name)
- [InternalOrganizationId](#internalorganizationid)
- [InterpretedByHealthcarePerformerId](#interpretedbyhealthcareperformerid)
- [IssuedByHealthcarePerformerId](#issuedbyhealthcareperformerid)
- [IssuedDateTime](#issueddatetime)
- [KQ_AccountId](#kq_accountid)
- [KQ_AuthenticatorId](#kq_authenticatorid)
- [KQ_BasedOnReferenceId](#kq_basedonreferenceid)
- [KQ_CareObservationId](#kq_careobservationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_CustodianOrganizationId](#kq_custodianorganizationid)
- [KQ_DiagnosticDocumentFormatCodeId](#kq_diagnosticdocumentformatcodeid)
- [KQ_DiagnosticDocumentSecurityCodeId](#kq_diagnosticdocumentsecuritycodeid)
- [KQ_DiagnosticSummaryCodeId](#kq_diagnosticsummarycodeid)
- [KQ_DiagnosticSummaryTypeCodeId](#kq_diagnosticsummarytypecodeid)
- [KQ_Id](#kq_id)
- [KQ_InterpretedByHealthcarePerformerId](#kq_interpretedbyhealthcareperformerid)
- [KQ_IssuedByHealthcarePerformerId](#kq_issuedbyhealthcareperformerid)
- [KQ_PatientId](#kq_patientid)
- [Name](#name)
- [PatientId](#patientid)
- [ReportAttachmentId](#reportattachmentid)
- [UsageType](#usagetype)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### AttachmentLanguage

- **Field API Name:** `ssot__AttachmentLanguage__c`
- **Data Type:** TEXT
- **Description:** The language used in report attachments.

### AuthenticatorId

- **Field API Name:** `ssot__AuthenticatorId__c`
- **Data Type:** TEXT
- **Description:** Who/what authenticated the document.

### AuthenticatorObject

- **Field API Name:** `ssot__AuthenticatorObject__c`
- **Data Type:** TEXT
- **Description:** The object name for the Authenticator field record.

### BasedOnReferenceId

- **Field API Name:** `ssot__BasedOnReferenceId__c`
- **Data Type:** TEXT
- **Description:** Details concerning a service requested.

### BasedOnReferenceObject

- **Field API Name:** `ssot__BasedOnReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Based On Reference field record.

### CareObservationId

- **Field API Name:** `ssot__CareObservationId__c`
- **Data Type:** TEXT
- **Description:** Measurements and simple assertions made about a patient, device or other subject. Example: Glucose levels in blood.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with diagnostic summary.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** An encounter is an interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.

### CustodianOrganizationId

- **Field API Name:** `ssot__CustodianOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Organization which maintains the document.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiagnosticDocumentFormatCodeId

- **Field API Name:** `ssot__DiagnosticDocumentFormatCodeId__c`
- **Data Type:** TEXT
- **Description:** Format/content rules for diagnostic documents based on HL7 formatcodes. Example values: urn:ihe:pcc:xphr:2007 for 'Personal Health Records', urn:ihe:pcc:crc:2008 for 'Cancer Registry Content (CRC)'.

### DiagnosticDocumentSecurityCodeId

- **Field API Name:** `ssot__DiagnosticDocumentSecurityCodeId__c`
- **Data Type:** TEXT
- **Description:** Document security tags for diagnostic documents, based on HL7 security-labels. Values include: Low, Unrestricted, Moderate and Normal.

### DiagnosticDocumentTypeCodeId

- **Field API Name:** `ssot__DiagnosticDocumentTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Diagnostic summary document types, based on HL7 c80-doc-typecodes. Examples: 55107-7 for 'addendum document' and 34744-3 for 'Nurse Admission evaluation note.

### DiagnosticSummaryCategory

- **Field API Name:** `ssot__DiagnosticSummaryCategory__c`
- **Data Type:** TEXT
- **Description:** A code that classifies the clinical discipline, department or diagnostic service that created the report. Examples: Audiology, Blood Bank, Chemistry.

### DiagnosticSummaryCodeId

- **Field API Name:** `ssot__DiagnosticSummaryCodeId__c`
- **Data Type:** TEXT
- **Description:** Code that summarizes clinical findings Based on HL7 clinical-findings. Example values: 129007 for 'Homoiothermia', 140004 for ''Chronic pharyngitis.

### DiagnosticSummaryDocumentStage

- **Field API Name:** `ssot__DiagnosticSummaryDocumentStage__c`
- **Data Type:** TEXT
- **Description:** Stage of the Diagnostic Summary Document. Based on HL7 composition-status. values include: preliminary, final, amended, entered-in-error.

### DiagnosticSummaryStatus

- **Field API Name:** `ssot__DiagnosticSummaryStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the diagnostic report. Values: Registered, Partial, Preliminary, Final.

### DiagnosticSummaryText

- **Field API Name:** `ssot__DiagnosticSummaryText__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### DiagnosticSummaryTypeCodeId

- **Field API Name:** `ssot__DiagnosticSummaryTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Example of Diagnostic Summary Type Code: 10248-3 for 'Oxygen content in Superior vena cava', 10353-1 for 'Bacteria identified in Nose by Aerobe culture.

### DiagnosticSummaryUsageTypeCode

- **Field API Name:** `ssot__DiagnosticSummaryUsageTypeCode__c`
- **Data Type:** TEXT
- **Description:** Definition TBD.

### EffectiveEndDateTime

- **Field API Name:** `ssot__EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Clinically relevant time/time-period for report.

### EffectiveStartDateTime

- **Field API Name:** `ssot__EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Clinically relevant time/time-period for report.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DiagnosticSummary record. Maximum size is 36 characters.

### Image1Url

- **Field API Name:** `ssot__Image1Url__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### Image2Url

- **Field API Name:** `ssot__Image2Url__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### Image3Url

- **Field API Name:** `ssot__Image3Url__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### Image4Url

- **Field API Name:** `ssot__Image4Url__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### Image5Url

- **Field API Name:** `ssot__Image5Url__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComment1Name

- **Field API Name:** `ssot__ImageComment1Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComment2Name

- **Field API Name:** `ssot__ImageComment2Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComment3Name

- **Field API Name:** `ssot__ImageComment3Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComment4Name

- **Field API Name:** `ssot__ImageComment4Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComment5Name

- **Field API Name:** `ssot__ImageComment5Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComments1Name

- **Field API Name:** `ssot__ImageComments1Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComments2Name

- **Field API Name:** `ssot__ImageComments2Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComments3Name

- **Field API Name:** `ssot__ImageComments3Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComments4Name

- **Field API Name:** `ssot__ImageComments4Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### ImageComments5Name

- **Field API Name:** `ssot__ImageComments5Name__c`
- **Data Type:** TEXT
- **Description:** Key image associated with this report.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InterpretedByHealthcarePerformerId

- **Field API Name:** `ssot__InterpretedByHealthcarePerformerId__c`
- **Data Type:** TEXT
- **Description:** A person with a role in a patient medication event such as a doctor, nurse or relative of the patient, who interpreted for the patient.

### IssuedByHealthcarePerformerId

- **Field API Name:** `ssot__IssuedByHealthcarePerformerId__c`
- **Data Type:** TEXT
- **Description:** A person with a role in a patient medication event such as a doctor, nurse or relative of the patient, who issued the report.

### IssuedDateTime

- **Field API Name:** `ssot__IssuedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time that this version of the report was made available to providers, typically after the report was reviewed and verified.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AuthenticatorId

- **Field API Name:** `KQ_AuthenticatorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthenticatorId

### KQ_BasedOnReferenceId

- **Field API Name:** `KQ_BasedOnReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BasedOnReferenceId

### KQ_CareObservationId

- **Field API Name:** `KQ_CareObservationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareObservationId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_CustodianOrganizationId

- **Field API Name:** `KQ_CustodianOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustodianOrganizationId

### KQ_DiagnosticDocumentFormatCodeId

- **Field API Name:** `KQ_DiagnosticDocumentFormatCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticDocumentFormatCodeId

### KQ_DiagnosticDocumentSecurityCodeId

- **Field API Name:** `KQ_DiagnosticDocumentSecurityCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticDocumentSecurityCodeId

### KQ_DiagnosticSummaryCodeId

- **Field API Name:** `KQ_DiagnosticSummaryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticSummaryCodeId

### KQ_DiagnosticSummaryTypeCodeId

- **Field API Name:** `KQ_DiagnosticSummaryTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticSummaryTypeCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InterpretedByHealthcarePerformerId

- **Field API Name:** `KQ_InterpretedByHealthcarePerformerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InterpretedByHealthcarePerformerId

### KQ_IssuedByHealthcarePerformerId

- **Field API Name:** `KQ_IssuedByHealthcarePerformerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuedByHealthcarePerformerId

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Diagnostic Summary.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** A person receiving or registered to receive medical treatment.

### ReportAttachmentId

- **Field API Name:** `ssot__ReportAttachmentId__c`
- **Data Type:** TEXT
- **Description:** Text, voice, image or video data.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The use case type of the record.
