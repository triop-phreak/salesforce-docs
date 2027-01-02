---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd079fc4f2af591fdea3dc66656b516bd5460e35d6faf604778a439b2381ec2a
title: Healthcare Performer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareperformerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareperformerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab32ccb6c6632b7adc2fc57ffc48090dcf4f139b7d865440f3369d277f344aaa
products:
  - Data 360
---
# Healthcare Performer DMO

A practitioner, person, or device that performs a healthcare service.

## Object Properties

**Object API Name:** `ssot__HealthcarePerformer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PerformerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SourceServiceReferenceId** has a FOREIGNKEY relationship with the [Patient Medication Dispense DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationdispensedmo-dmo.md) `Id` field.
- **SourceServiceReferenceId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **SourceServiceReferenceId** has a FOREIGNKEY relationship with the [Patient Immunization DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientimmunizationdmo-dmo.md) `Id` field.
- **SourceServiceReferenceId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **RoleId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **RoleId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **PerformerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PerformerId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **SourceServiceReferenceId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **AffiliatedOrganizationId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SourceServiceReferenceId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.


## Fields

- [AffiliatedOrganizationId](#affiliatedorganizationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PerformerId](#kq_performerid)
- [KQ_RoleId](#kq_roleid)
- [KQ_SourceServiceReferenceId](#kq_sourceservicereferenceid)
- [MedicalSpecialty](#medicalspecialty)
- [Name](#name)
- [PerformerId](#performerid)
- [PerformerObject](#performerobject)
- [RoleId](#roleid)
- [SourceServiceReferenceId](#sourceservicereferenceid)
- [SourceServiceReferenceObject](#sourceservicereferenceobject)
- [SourceSystem](#sourcesystem)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModifiedDate](#sourcesystemmodifieddate)

### AffiliatedOrganizationId

- **Field API Name:** `ssot__AffiliatedOrganizationId__c`
- **Data Type:** TEXT
- **Description:** An organization such as a clinic or hospital with which the medical performer has a relationship.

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
- **Description:** Required. A unique, system-generated identifier for this HealthcarePerformer record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PerformerId

- **Field API Name:** `KQ_PerformerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PerformerId

### KQ_RoleId

- **Field API Name:** `KQ_RoleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RoleId

### KQ_SourceServiceReferenceId

- **Field API Name:** `KQ_SourceServiceReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceServiceReferenceId

### MedicalSpecialty

- **Field API Name:** `ssot__MedicalSpecialty__c`
- **Data Type:** TEXT
- **Description:** A medical specialty that the healthcare performer has.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of healthcare performer.

### PerformerId

- **Field API Name:** `ssot__PerformerId__c`
- **Data Type:** TEXT
- **Description:** A practitioner/person such as doctor/nurse that may play the role of a healthcare performer.

### PerformerObject

- **Field API Name:** `ssot__PerformerObject__c`
- **Data Type:** TEXT
- **Description:** A person such as a relative, who may play the role of a Healthcare Performer.

### RoleId

- **Field API Name:** `ssot__RoleId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that specifies the care performer's role in the care event.

### SourceServiceReferenceId

- **Field API Name:** `ssot__SourceServiceReferenceId__c`
- **Data Type:** TEXT
- **Description:** The source/parent service reference for which the performer is performing.

### SourceServiceReferenceObject

- **Field API Name:** `ssot__SourceServiceReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the source service reference field.

### SourceSystem

- **Field API Name:** `ssot__SourceSystem__c`
- **Data Type:** TEXT
- **Description:** System from which this request was sourced.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the system from which the request was sourced.

### SourceSystemModifiedDate

- **Field API Name:** `ssot__SourceSystemModifiedDate__c`
- **Data Type:** DATEONLY
- **Description:** Timestamp of the most recent update from the source system.
