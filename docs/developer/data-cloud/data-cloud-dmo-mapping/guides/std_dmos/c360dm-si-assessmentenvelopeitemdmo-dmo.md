---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95727706916f36493361385952a65d269d3c865d2f674faa6564db6c33c78b0f
title: Assessment Envelope Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentenvelopeitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentenvelopeitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: edbcb8bf8f7bd40e1fd3df6a12bfbea8db26f9560a10d16d28f9898695d9075e
products:
  - Data 360
---
# Assessment Envelope Item DMO

## Object Properties

**Object API Name:** `ssot__AssessmentEnvelopeItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.
- **AssessmentEnvelopeId** has a FOREIGNKEY relationship with the [Assessment Envelope DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentenvelopedmo-dmo.md) `Id` field.


## Fields

- [AssessmentEnvelopeId](#assessmentenvelopeid)
- [AssessmentId](#assessmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnvelopeItemStatus](#envelopeitemstatus)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentEnvelopeId](#kq_assessmentenvelopeid)
- [KQ_AssessmentId](#kq_assessmentid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AssessmentEnvelopeId

- **Field API Name:** `ssot__AssessmentEnvelopeId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Assessment Envelope.

### AssessmentId

- **Field API Name:** `ssot__AssessmentId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Assessment.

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

### EnvelopeItemStatus

- **Field API Name:** `ssot__EnvelopeItemStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the envelope that contains the assessments of a patient.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentEnvelopeItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentEnvelopeId

- **Field API Name:** `KQ_AssessmentEnvelopeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentEnvelopeId

### KQ_AssessmentId

- **Field API Name:** `KQ_AssessmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the assessment envelope item.
