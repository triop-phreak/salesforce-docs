---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf51b68a711d4f975ec05959892c5d523115b6a4fa316099430720d63d5c5499
title: Violation Type Relation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-violationtyperelationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-violationtyperelationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b998b99a465c018bf30647d999cd848de9ba50e9a85cdcac7eaac304943abc6b
products:
  - Data 360
---
# Violation Type Relation DMO

## Object Properties

**Object API Name:** `ssot__ViolationTypeRelation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ViolationTypeId** has a FOREIGNKEY relationship with the [Violation Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-violationtypedmo-dmo.md) `Id` field.
- **ReferenceObjectId** has a FOREIGNKEY relationship with the [Assessment Question Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentquestionversiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceObjectId](#kq_referenceobjectid)
- [KQ_ViolationTypeId](#kq_violationtypeid)
- [Name](#name)
- [ReferenceObjectId](#referenceobjectid)
- [ReferenceObjectName](#referenceobjectname)
- [ViolationTypeId](#violationtypeid)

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
- **Description:** Required. A unique, system-generated identifier for this ViolationTypeRelation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceObjectId

- **Field API Name:** `KQ_ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceObjectId

### KQ_ViolationTypeId

- **Field API Name:** `KQ_ViolationTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ViolationTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the violation type use.

### ReferenceObjectId

- **Field API Name:** `ssot__ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** The record that's related to the violation type code use record.

### ReferenceObjectName

- **Field API Name:** `ssot__ReferenceObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the reference object. For example, AssessmentQuestionVersion.

### ViolationTypeId

- **Field API Name:** `ssot__ViolationTypeId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent Violation Type.
