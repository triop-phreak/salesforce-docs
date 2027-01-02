---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05d060f9bd8d4aef2124bb66821815222dae3717b3990d2e24de9c9aa68363a2
title: Subject Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-subjectassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-subjectassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 926b1ddcf75369a7815e2deb0ba87c37106593e0b47d2d6310f0dabe313d20b7
products:
  - Data 360
---
# Subject Assignment DMO

## Object Properties

**Object API Name:** `ssot__SubjectAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssignmentObject](#assignmentobject)
- [AssignmentObjectId](#assignmentobjectid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [SubjectId](#subjectid)

### AssignmentObject

- **Field API Name:** `ssot__AssignmentObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the assignment object.

### AssignmentObjectId

- **Field API Name:** `ssot__AssignmentObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
