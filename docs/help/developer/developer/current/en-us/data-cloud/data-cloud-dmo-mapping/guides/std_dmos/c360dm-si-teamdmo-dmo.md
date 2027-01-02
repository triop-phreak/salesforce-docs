---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811c19fce54f8db4442630e8f15b4639ea102b025eb86f8b9b4e8762d3e12ae5
title: Team DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-teamdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-teamdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51422c8560b9827b1f7b886dcf62e72b5c961b14b914e0cfa9ebc0357719f9fc
products:
  - Data 360
---
# Team DMO

## Object Properties

**Object API Name:** `ssot__Team__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DepartmentId](#departmentid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [TeamType](#teamtype)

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

### DepartmentId

- **Field API Name:** `ssot__DepartmentId__c`
- **Data Type:** TEXT
- **Description:** A division of a larger organization such as a government, university, business, or shop, dealing with a specific subject, commodity, or area of activity.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Team record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Short description of the Team.

### TeamType

- **Field API Name:** `ssot__TeamType__c`
- **Data Type:** TEXT
- **Description:** Examples of Team Type may include Sales Team, Service Team and Customer Support Team.
