---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e806865e0fd5b711a5c4164ba29a673684eacf2ddfd984d6be1518a8944212a
title: Disease Investigation Case DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-diseaseinvestigationcasedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diseaseinvestigationcasedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56b9a2dbb93d26a6470d60b71cd696bbd1eeb033a48624745e93f03465ba3fd2
products:
  - Data 360
---
# Disease Investigation Case DMO

## Object Properties

**Object API Name:** `ssot__DiseaseInvestigationCase__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiseaseInvestigationId](#diseaseinvestigationid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the disease investigation.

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

### DiseaseInvestigationId

- **Field API Name:** `ssot__DiseaseInvestigationId__c`
- **Data Type:** TEXT
- **Description:** The parent disease investigation associated with the case.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DiseaseInvestigationCase record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
