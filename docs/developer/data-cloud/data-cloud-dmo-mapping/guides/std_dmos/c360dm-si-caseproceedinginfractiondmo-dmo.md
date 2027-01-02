---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80bba7decfcceeabee77a17f0232c2a64a541a6c9e7c98ae4bef1994e1611013
title: Case Proceeding Infraction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseproceedinginfractiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedinginfractiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 618731bb526464411d9ab1aacf02abb7efc2c203fcb550ec5267cd718b27b0e9
products:
  - Data 360
---
# Case Proceeding Infraction DMO

## Object Properties

**Object API Name:** `ssot__CaseProceedingInfraction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseProceedingId** has a FOREIGNKEY relationship with the [Case Proceeding DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingdmo-dmo.md) `Id` field.
- **InfractionId** has a FOREIGNKEY relationship with the [Regulatory Code Violation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodeviolationdmo-dmo.md) `Id` field.


## Fields

- [CaseProceedingId](#caseproceedingid)
- [CaseProceedingInfractionReportingReason](#caseproceedinginfractionreportingreason)
- [CaseProceedingInfractionReportingType](#caseproceedinginfractionreportingtype)
- [CaseProceedingInfractionStatus](#caseproceedinginfractionstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InfractionId](#infractionid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseProceedingId](#kq_caseproceedingid)
- [KQ_Id](#kq_id)
- [KQ_InfractionId](#kq_infractionid)

### CaseProceedingId

- **Field API Name:** `ssot__CaseProceedingId__c`
- **Data Type:** TEXT
- **Description:** The case proceeding associated with the infraction.

### CaseProceedingInfractionReportingReason

- **Field API Name:** `ssot__CaseProceedingInfractionReportingReason__c`
- **Data Type:** TEXT
- **Description:** The reason for using the reporting type for the infraction.

### CaseProceedingInfractionReportingType

- **Field API Name:** `ssot__CaseProceedingInfractionReportingType__c`
- **Data Type:** TEXT
- **Description:** The type of infraction reporting. For example, Exhibit Proof, Piece of Evidence, Token.

### CaseProceedingInfractionStatus

- **Field API Name:** `ssot__CaseProceedingInfractionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the case proceeding infraction. Ex -Qualified, Disqualified.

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
- **Description:** Required. A unique, system-generated identifier for this CaseProceedingInfraction record. Maximum size is 15 characters.

### InfractionId

- **Field API Name:** `ssot__InfractionId__c`
- **Data Type:** TEXT
- **Description:** The infraction associated with the case proceeding.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseProceedingId

- **Field API Name:** `KQ_CaseProceedingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseProceedingId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InfractionId

- **Field API Name:** `KQ_InfractionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InfractionId
