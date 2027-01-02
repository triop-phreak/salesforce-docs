---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6db0328e05c76aba75efb67e652e7837a04ad0b2a0f218be3d12a8f7f337ab4
title: Care Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14cc297dbb77765ec8cbeea2f054a18987caa3123506973ee411bf29748b3391
products:
  - Data 360
---
# Care Plan DMO

## Object Properties

**Object API Name:** `ssot__CarePlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **CarePlanTemplateId** has a FOREIGNKEY relationship with the [Care Plan Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplantemplatedmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **AuthorId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **AuthorId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AuthorId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **AuthorId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.


## Fields

- [AuthorId](#authorid)
- [AuthorizationType](#authorizationtype)
- [CarePlanStatus](#careplanstatus)
- [CarePlanTemplateId](#careplantemplateid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AuthorId](#kq_authorid)
- [KQ_CarePlanTemplateId](#kq_careplantemplateid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [Name](#name)
- [ParticipantId](#participantid)
- [StartDateTime](#startdatetime)

### AuthorId

- **Field API Name:** `ssot__AuthorId__c`
- **Data Type:** TEXT
- **Description:** The author of the care plan.

### AuthorizationType

- **Field API Name:** `ssot__AuthorizationType__c`
- **Data Type:** TEXT
- **Description:** The type of authorization provided for the care plan.

### CarePlanStatus

- **Field API Name:** `ssot__CarePlanStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the care plan.

### CarePlanTemplateId

- **Field API Name:** `ssot__CarePlanTemplateId__c`
- **Data Type:** TEXT
- **Description:** The care plan template associated with the care plan.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the care plan.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The encounter during which the care plan was created.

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
- **Description:** The description of the care plan record.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date until when the care plan is effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CarePlan record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AuthorId

- **Field API Name:** `KQ_AuthorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthorId

### KQ_CarePlanTemplateId

- **Field API Name:** `KQ_CarePlanTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanTemplateId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the care plan record.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the care plan.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the care plan is effective.
