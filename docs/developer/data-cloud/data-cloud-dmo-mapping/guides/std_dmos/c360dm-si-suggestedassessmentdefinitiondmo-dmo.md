---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42355f5c77081b797db1c3b9160a975caecd6602254fba56e07f0c77c61b95a9
title: Suggested Assessment Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-suggestedassessmentdefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-suggestedassessmentdefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61984bcd9ec5d38472ec6bf133efc3a562aebf6294017d85e7bd605ce2339536
products:
  - Data 360
---
# Suggested Assessment Definition DMO

## Object Properties

**Object API Name:** `ssot__SuggestedAssessmentDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentDefinitionReferenceId** has a FOREIGNKEY relationship with the [External Assessment Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-externalassessmentdefinitiondmo-dmo.md) `Id` field.
- **SourceContextId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **SourceContextId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AssessmentDefinitionReferenceId](#assessmentdefinitionreferenceid)
- [AssessmentRefObjectName](#assessmentrefobjectname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentDefinitionReferenceId](#kq_assessmentdefinitionreferenceid)
- [KQ_Id](#kq_id)
- [KQ_SourceContextId](#kq_sourcecontextid)
- [KQ_SubjectId](#kq_subjectid)
- [Name](#name)
- [SourceContextId](#sourcecontextid)
- [SubjectId](#subjectid)
- [SubjectRefObjectName](#subjectrefobjectname)
- [SuggestedAssessmentStatus](#suggestedassessmentstatus)

### AssessmentDefinitionReferenceId

- **Field API Name:** `ssot__AssessmentDefinitionReferenceId__c`
- **Data Type:** TEXT
- **Description:** The reference record of the object associated with the suggested assessment. For example, ExternalAssessmentDefinition.

### AssessmentRefObjectName

- **Field API Name:** `ssot__AssessmentRefObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the Signature Context reference object. For example, ExternalAssessmentDefinition.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SuggestedAssessmentDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentDefinitionReferenceId

- **Field API Name:** `KQ_AssessmentDefinitionReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentDefinitionReferenceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SourceContextId

- **Field API Name:** `KQ_SourceContextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceContextId

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the suggested assessment definition.

### SourceContextId

- **Field API Name:** `ssot__SourceContextId__c`
- **Data Type:** TEXT
- **Description:** Reference to the context from which the suggested assessment definition record was created. For example, Case, ClinicalServiceRequest.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** Reference to the subject of the assessment. For example, Account, PartyProfile.

### SubjectRefObjectName

- **Field API Name:** `ssot__SubjectRefObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the Subject Ref Object object. For example, Account.

### SuggestedAssessmentStatus

- **Field API Name:** `ssot__SuggestedAssessmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the suggested assessment. For example,  Suggested/In Progress/Completed/Ignored.
