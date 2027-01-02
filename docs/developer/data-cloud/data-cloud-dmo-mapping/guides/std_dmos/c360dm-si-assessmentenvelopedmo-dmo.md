---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3309e606c8b9e64065ed270dab1b57c1619a5d77f61da78d44b0ba41da149fa4
title: Assessment Envelope DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentenvelopedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentenvelopedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 437f0313dba32bda522c834be6df7d21718df19ec0e97750cc374ec7a2094ff4
products:
  - Data 360
---
# Assessment Envelope DMO

## Object Properties

**Object API Name:** `ssot__AssessmentEnvelope__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RequestReferenceId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **RequestReferenceId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **RequestReferenceId** has a FOREIGNKEY relationship with the [Service Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentdmo-dmo.md) `Id` field.
- **RequestReferenceId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **RecipientId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RecipientId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnvelopeNotificationStatus](#envelopenotificationstatus)
- [EnvelopeStatus](#envelopestatus)
- [ExpirationDateTime](#expirationdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RecipientId](#kq_recipientid)
- [KQ_RequestReferenceId](#kq_requestreferenceid)
- [Name](#name)
- [RecipientId](#recipientid)
- [RecipientObject](#recipientobject)
- [RequestReferenceId](#requestreferenceid)
- [RequestReferenceObject](#requestreferenceobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnvelopeNotificationStatus

- **Field API Name:** `ssot__EnvelopeNotificationStatus__c`
- **Data Type:** TEXT
- **Description:** The sent status of the assessment envelope. For example, Sent, Not Sent.

### EnvelopeStatus

- **Field API Name:** `ssot__EnvelopeStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the envelope that contains the assessments of a patient.

### ExpirationDateTime

- **Field API Name:** `ssot__ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of assessment envelope expiration.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentEnvelope record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RecipientId

- **Field API Name:** `KQ_RecipientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecipientId

### KQ_RequestReferenceId

- **Field API Name:** `KQ_RequestReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestReferenceId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the assessment envelope.

### RecipientId

- **Field API Name:** `ssot__RecipientId__c`
- **Data Type:** TEXT
- **Description:** The reference to the Recipient of the assessment envelope request. Ex -Account, AccountContact.

### RecipientObject

- **Field API Name:** `ssot__RecipientObject__c`
- **Data Type:** TEXT
- **Description:** Name of the Recipient reference object. For example, Account, AccountContact.

### RequestReferenceId

- **Field API Name:** `ssot__RequestReferenceId__c`
- **Data Type:** TEXT
- **Description:** The reference to the context of the assessment envelope request. For example, Case, ServiceAppointment, ClinicalEncounter, ClinicalServiceRequest.

### RequestReferenceObject

- **Field API Name:** `ssot__RequestReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Name of the request reference object. For example, Case, ServiceAppointment, ClinicalEncounter, ClinicalServiceRequest.
