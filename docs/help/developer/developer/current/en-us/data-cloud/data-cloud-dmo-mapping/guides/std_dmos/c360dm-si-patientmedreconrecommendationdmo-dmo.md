---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07e2fed899636c66c0fc95e5bd4c2acc65e9efcb136bcafd11680ad0f1b602c0
title: Patient Medication Recon Recommendation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedreconrecommendationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedreconrecommendationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3e32c61fda9bdf8ef0cc9be3e26dd126c0c7d9141f568957412087457055cc8
products:
  - Data 360
---
# Patient Medication Recon Recommendation DMO

## Object Properties

**Object API Name:** `ssot__PatientMedReconRecommendation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MedicationReconciliationId** has a FOREIGNKEY relationship with the [Patient Medication Reconciliation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationreconciliationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MedicationReconciliationId](#kq_medicationreconciliationid)
- [MedicationReconciliationId](#medicationreconciliationid)
- [Name](#name)
- [NoteForPatientText](#noteforpatienttext)
- [NoteForProviderText](#noteforprovidertext)
- [RecommendationPriorityLevel](#recommendationprioritylevel)
- [RecommendationReasonSubtype](#recommendationreasonsubtype)
- [RecommendationReasonType](#recommendationreasontype)
- [RecommendationSubtype](#recommendationsubtype)
- [RecommendationType](#recommendationtype)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModifiedDateTime](#sourcesystemmodifieddatetime)
- [SourceSystemName](#sourcesystemname)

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
- **Description:** To hold the description of the recommendation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientMedReconRecommendation record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicationReconciliationId

- **Field API Name:** `KQ_MedicationReconciliationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationReconciliationId

### MedicationReconciliationId

- **Field API Name:** `ssot__MedicationReconciliationId__c`
- **Data Type:** TEXT
- **Description:** Its parent child relationship with Medication Reconciliation entity.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** This field is to store the name of the recommendation.

### NoteForPatientText

- **Field API Name:** `ssot__NoteForPatientText__c`
- **Data Type:** TEXT
- **Description:** The text content for the note for patient of the patient med recon recommendation. Maximum size is 255 characters.

### NoteForProviderText

- **Field API Name:** `ssot__NoteForProviderText__c`
- **Data Type:** TEXT
- **Description:** The text content for the note for provider of the patient med recon recommendation. Maximum size is 255 characters.

### RecommendationPriorityLevel

- **Field API Name:** `ssot__RecommendationPriorityLevel__c`
- **Data Type:** TEXT
- **Description:** The urgency level.

### RecommendationReasonSubtype

- **Field API Name:** `ssot__RecommendationReasonSubtype__c`
- **Data Type:** TEXT
- **Description:** Specified sub reason of the recommendation.

### RecommendationReasonType

- **Field API Name:** `ssot__RecommendationReasonType__c`
- **Data Type:** TEXT
- **Description:** The reason of the recommendation.

### RecommendationSubtype

- **Field API Name:** `ssot__RecommendationSubtype__c`
- **Data Type:** TEXT
- **Description:** Specifies sub type of the recommendation.

### RecommendationType

- **Field API Name:** `ssot__RecommendationType__c`
- **Data Type:** TEXT
- **Description:** Specified type of the recommendation.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** It is to store external source system identifier from where the data being imported/sourced to salesforce.

### SourceSystemModifiedDateTime

- **Field API Name:** `ssot__SourceSystemModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** It is to store last modified data time of the external record in source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** It is to store external source system name from where the data being imported to salesforce.
