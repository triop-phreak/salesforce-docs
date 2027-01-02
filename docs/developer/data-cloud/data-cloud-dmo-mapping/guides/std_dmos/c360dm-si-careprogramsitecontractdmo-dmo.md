---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 530e9086ff3c1073ae71f1922ded28dfc946f4090132331881d1f922f04b5227
title: Care Program Site Contract DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramsitecontractdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramsitecontractdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d26330d5218c74a59fcabb3a2ab0b1b12ed91853c3b79a11d86526acc340b4e2
products:
  - Data 360
---
# Care Program Site Contract DMO

## Object Properties

**Object API Name:** `ssot__CareProgramSiteContract__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContractId** has a FOREIGNKEY relationship with the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdmo-dmo.md) `Id` field.
- **CareProgramSiteId** has a FOREIGNKEY relationship with the [Care Program Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramsitedmo-dmo.md) `Id` field.


## Fields

- [CareProgramSiteId](#careprogramsiteid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractId](#contractid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramSiteId](#kq_careprogramsiteid)
- [KQ_ContractId](#kq_contractid)
- [KQ_Id](#kq_id)

### CareProgramSiteId

- **Field API Name:** `ssot__CareProgramSiteId__c`
- **Data Type:** TEXT
- **Description:** The parent care program site associated with the record that the sponsor intends to engage through a contract.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractId

- **Field API Name:** `ssot__ContractId__c`
- **Data Type:** TEXT
- **Description:** The contract associated with the record between the sponsor and the care program site.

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
- **Description:** Required. A unique, system-generated identifier for this CareProgramSiteContract record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramSiteId

- **Field API Name:** `KQ_CareProgramSiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramSiteId

### KQ_ContractId

- **Field API Name:** `KQ_ContractId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContractId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
