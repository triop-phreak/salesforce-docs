---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d5fd757c78df5f54c00e0495e58001b63bff60c1717d5ab173954c677e99692
title: Research Study DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-researchstudydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecf4b100bd5343d8a3416659880f859c7da42b7103fbc54c403162dc19d0697d
products:
  - Data 360
---
# Research Study DMO

## Object Properties

**Object API Name:** `ssot__ResearchStudy__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BlindingTypeCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **BlindingTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.
- **CareSpecialtyId** has a FOREIGNKEY relationship with the [Care Specialty DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carespecialtydmo-dmo.md) `Id` field.
- **ProtocolDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.


## Fields

- [ActualFinalDbLockDate](#actualfinaldblockdate)
- [ActualFirstPtcpEnrollmentDate](#actualfirstptcpenrollmentdate)
- [ActualFirstPtcpFirstVisitDate](#actualfirstptcpfirstvisitdate)
- [ActualFirstPtcpLastVisitDate](#actualfirstptcplastvisitdate)
- [ActualLastPtcpEnrollmentDate](#actuallastptcpenrollmentdate)
- [ActualLastPtcpFirstVisitDate](#actuallastptcpfirstvisitdate)
- [ActualLastPtcpLastVisitDate](#actuallastptcplastvisitdate)
- [BiospecRetentionType](#biospecretentiontype)
- [BlindingTypeCodeId](#blindingtypecodeid)
- [CareProgramId](#careprogramid)
- [CareSpecialtyId](#carespecialtyid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DiscontinuationReason](#discontinuationreason)
- [EligibleGender](#eligiblegender)
- [EligibleMaximumAgeNumber](#eligiblemaximumagenumber)
- [EligibleMinimumAgeNumber](#eligibleminimumagenumber)
- [EndDate](#enddate)
- [ForecastedFirstPtcpEnrollmentDate](#forecastedfirstptcpenrollmentdate)
- [ForecastedFirstPtcpFirstVisitDate](#forecastedfirstptcpfirstvisitdate)
- [ForecastedFirstPtcpLastVisitDate](#forecastedfirstptcplastvisitdate)
- [ForecastedLastPtcpEnrollmentDate](#forecastedlastptcpenrollmentdate)
- [ForecastedLastPtcpFirstVisitDate](#forecastedlastptcpfirstvisitdate)
- [ForecastedLastPtcpLastVisitDate](#forecastedlastptcplastvisitdate)
- [Id](#id)
- [InclusionExclusionCriteriaText](#inclusionexclusioncriteriatext)
- [IntentType](#intenttype)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BlindingTypeCodeId](#kq_blindingtypecodeid)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_CareSpecialtyId](#kq_carespecialtyid)
- [KQ_Id](#kq_id)
- [KQ_ProtocolDocumentId](#kq_protocoldocumentid)
- [Name](#name)
- [Phase](#phase)
- [PlannedFinalDbLockDate](#plannedfinaldblockdate)
- [PrimaryContactPhoneId](#primarycontactphoneid)
- [ProtocolDocumentId](#protocoldocumentid)
- [PublicationStatus](#publicationstatus)
- [ResearchStudyNumber](#researchstudynumber)
- [ShouldAcptHealthyCandidates](#shouldacpthealthycandidates)
- [StartDate](#startdate)
- [Summary](#summary)
- [TitleText](#titletext)
- [Type](#type)
- [UniformResourceIdentifier](#uniformresourceidentifier)

### ActualFinalDbLockDate

- **Field API Name:** `ssot__ActualFinalDbLockDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date on which the final database lock is implemented at the site. The data collection is completed by this date, and the collected data cannot be changed after this date.

### ActualFirstPtcpEnrollmentDate

- **Field API Name:** `ssot__ActualFirstPtcpEnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date on which the first participant enrolled across all clinical trial sites.

### ActualFirstPtcpFirstVisitDate

- **Field API Name:** `ssot__ActualFirstPtcpFirstVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date when the first participant visits the site for the first time.

### ActualFirstPtcpLastVisitDate

- **Field API Name:** `ssot__ActualFirstPtcpLastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date when the first participant visits the site for the last time.

### ActualLastPtcpEnrollmentDate

- **Field API Name:** `ssot__ActualLastPtcpEnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date on which the last participant enrolled across all clinical trial sites.

### ActualLastPtcpFirstVisitDate

- **Field API Name:** `ssot__ActualLastPtcpFirstVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date when the last participant visits the site for the first time.

### ActualLastPtcpLastVisitDate

- **Field API Name:** `ssot__ActualLastPtcpLastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The actual date when the first participant visits the site for the last time.

### BiospecRetentionType

- **Field API Name:** `ssot__BiospecRetentionType__c`
- **Data Type:** TEXT
- **Description:** Whether samples of material from research participants are retained in a biorepository.

### BlindingTypeCodeId

- **Field API Name:** `ssot__BlindingTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Blinding Type of the Research Study.

### CareProgramId

- **Field API Name:** `ssot__CareProgramId__c`
- **Data Type:** TEXT
- **Description:** A detailed description of the research.

### CareSpecialtyId

- **Field API Name:** `ssot__CareSpecialtyId__c`
- **Data Type:** TEXT
- **Description:** The care specialty associated with the research study.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The record name of the study.

### DiscontinuationReason

- **Field API Name:** `ssot__DiscontinuationReason__c`
- **Data Type:** TEXT
- **Description:** The reason why the research was discontinued.

### EligibleGender

- **Field API Name:** `ssot__EligibleGender__c`
- **Data Type:** TEXT
- **Description:** The gender that's eligible for the research study.

### EligibleMaximumAgeNumber

- **Field API Name:** `ssot__EligibleMaximumAgeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum eligibility age of a candidate for the research study.

### EligibleMinimumAgeNumber

- **Field API Name:** `ssot__EligibleMinimumAgeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum eligibility age of a candidate for the research study.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the research ends.

### ForecastedFirstPtcpEnrollmentDate

- **Field API Name:** `ssot__ForecastedFirstPtcpEnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the first participant enrolls across all the clinical trial sites.

### ForecastedFirstPtcpFirstVisitDate

- **Field API Name:** `ssot__ForecastedFirstPtcpFirstVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the first participant visits the site for the first time.

### ForecastedFirstPtcpLastVisitDate

- **Field API Name:** `ssot__ForecastedFirstPtcpLastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date when the first participant visits the site for the last time.

### ForecastedLastPtcpEnrollmentDate

- **Field API Name:** `ssot__ForecastedLastPtcpEnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the last participant enrolls across all the clinical trial sites.

### ForecastedLastPtcpFirstVisitDate

- **Field API Name:** `ssot__ForecastedLastPtcpFirstVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the last participant visits the site for the first time.

### ForecastedLastPtcpLastVisitDate

- **Field API Name:** `ssot__ForecastedLastPtcpLastVisitDate__c`
- **Data Type:** DATEONLY
- **Description:** The forecasted date on which the last participant visits the site for the last time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ResearchStudy record. Maximum size is 15 characters.

### InclusionExclusionCriteriaText

- **Field API Name:** `ssot__InclusionExclusionCriteriaText__c`
- **Data Type:** TEXT
- **Description:** The inclusion criteria and exclusion criteria of the research study.

### IntentType

- **Field API Name:** `ssot__IntentType__c`
- **Data Type:** TEXT
- **Description:** The type of the research, based on the intent of its activities.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BlindingTypeCodeId

- **Field API Name:** `KQ_BlindingTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BlindingTypeCodeId

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

### KQ_CareSpecialtyId

- **Field API Name:** `KQ_CareSpecialtyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareSpecialtyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProtocolDocumentId

- **Field API Name:** `KQ_ProtocolDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProtocolDocumentId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The care program associated with the research study.

### Phase

- **Field API Name:** `ssot__Phase__c`
- **Data Type:** TEXT
- **Description:** The current phase of the research.

### PlannedFinalDbLockDate

- **Field API Name:** `ssot__PlannedFinalDbLockDate__c`
- **Data Type:** DATEONLY
- **Description:** The planned date on which the final database lock is implemented at the site. The data collection is completed by this date, and the collected data cannot be changed after this date.

### PrimaryContactPhoneId

- **Field API Name:** `ssot__PrimaryContactPhoneId__c`
- **Data Type:** TEXT
- **Description:** The primary phone number for the research study.

### ProtocolDocumentId

- **Field API Name:** `ssot__ProtocolDocumentId__c`
- **Data Type:** TEXT
- **Description:** The reference to protocol document uploaded for research study.

### PublicationStatus

- **Field API Name:** `ssot__PublicationStatus__c`
- **Data Type:** TEXT
- **Description:** The publication status of the research study's record.

### ResearchStudyNumber

- **Field API Name:** `ssot__ResearchStudyNumber__c`
- **Data Type:** TEXT
- **Description:** The identifier of the research study.

### ShouldAcptHealthyCandidates

- **Field API Name:** `ssot__ShouldAcptHealthyCandidates__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the research study should accept healthy candidates true) or not (false).

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the research starts.

### Summary

- **Field API Name:** `ssot__Summary__c`
- **Data Type:** TEXT
- **Description:** A brief summary of the research.

### TitleText

- **Field API Name:** `ssot__TitleText__c`
- **Data Type:** TEXT
- **Description:** The human-readable name of the research study.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** Type of the Research Study.

### UniformResourceIdentifier

- **Field API Name:** `ssot__UniformResourceIdentifier__c`
- **Data Type:** TEXT
- **Description:** The canonical identifier of the research study.
