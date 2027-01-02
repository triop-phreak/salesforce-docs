---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8057580e7cebce6a4f51dd9ab2be23818bbc876575bd7527a47edaa57b0f2505
title: Care Program Enrollment Card DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramenrollmentcarddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrollmentcarddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdd5c1142026c9678f347df4c5ddd672e7af8768d649a07bd1c25173c19751eb
products:
  - Data 360
---
# Care Program Enrollment Card DMO

## Object Properties

**Object API Name:** `ssot__CareProgramEnrollmentCard__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareProgramEnrolleeId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.


## Fields

- [CardNumber](#cardnumber)
- [CareProgramEnrolleeId](#careprogramenrolleeid)
- [CareProgramEnrollmentCardStatus](#careprogramenrollmentcardstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramEnrolleeId](#kq_careprogramenrolleeid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CardNumber

- **Field API Name:** `ssot__CardNumber__c`
- **Data Type:** TEXT
- **Description:** The unique card number for a care program. Often a membership number or enrollment code on a physical card assigned to the care program enrollee.

### CareProgramEnrolleeId

- **Field API Name:** `ssot__CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** The care program enrollee to which this care program card is associated.

### CareProgramEnrollmentCardStatus

- **Field API Name:** `ssot__CareProgramEnrollmentCardStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a card in relation to a care program enrollee.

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
- **Description:** Required. A unique, system-generated identifier for this CareProgramEnrollmentCard record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramEnrolleeId

- **Field API Name:** `KQ_CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramEnrolleeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.
