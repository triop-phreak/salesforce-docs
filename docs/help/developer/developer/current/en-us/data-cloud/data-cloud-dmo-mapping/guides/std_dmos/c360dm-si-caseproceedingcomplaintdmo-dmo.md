---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3235920c862c4c930445151113e82216242a5fd2d18f47deec8836d4a854df36
title: Case Proceeding Complaint DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseproceedingcomplaintdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingcomplaintdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46665706d84056fcc06e1d6e62b20a1c03f78e468425fcf4631723cf28427c19
products:
  - Data 360
---
# Case Proceeding Complaint DMO

## Object Properties

**Object API Name:** `ssot__CaseProceedingComplaint__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ComplaintId** has a FOREIGNKEY relationship with the [Complaint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complaintdmo-dmo.md) `Id` field.
- **CaseProceedingId** has a FOREIGNKEY relationship with the [Case Proceeding DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingdmo-dmo.md) `Id` field.


## Fields

- [CaseProceedingId](#caseproceedingid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplaintId](#complaintid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseProceedingId](#kq_caseproceedingid)
- [KQ_ComplaintId](#kq_complaintid)
- [KQ_Id](#kq_id)

### CaseProceedingId

- **Field API Name:** `ssot__CaseProceedingId__c`
- **Data Type:** TEXT
- **Description:** The case proceeding associated with the case proceeding complaint.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplaintId

- **Field API Name:** `ssot__ComplaintId__c`
- **Data Type:** TEXT
- **Description:** The complaint associated with the case proceeding.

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
- **Description:** Required. A unique, system-generated identifier for this CaseProceedingComplaint record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseProceedingId

- **Field API Name:** `KQ_CaseProceedingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseProceedingId

### KQ_ComplaintId

- **Field API Name:** `KQ_ComplaintId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComplaintId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
