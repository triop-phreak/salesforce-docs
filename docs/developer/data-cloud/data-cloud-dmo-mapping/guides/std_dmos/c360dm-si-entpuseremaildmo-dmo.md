---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce1df5944e0bedb8fdc344e118f00b7ebe8413873ae95e92d869744dc66e44e4
title: Enterprise User Email DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-entpuseremaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-entpuseremaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abb659bdce89d327640ad96e3d2bbc894a4cd495af839106567e5bbf009b2d10
products:
  - Data 360
---
# Enterprise User Email DMO

## Object Properties

**Object API Name:** `ssot__EntpUserEmail__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EnterpriseUserId** has a FOREIGNKEY relationship with the [Enterprise User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-entpuserdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmailAddress](#emailaddress)
- [EnterpriseSource](#enterprisesource)
- [EnterpriseUserId](#enterpriseuserid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EnterpriseUserId](#kq_enterpriseuserid)
- [KQ_Id](#kq_id)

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

### EmailAddress

- **Field API Name:** `ssot__EmailAddress__c`
- **Data Type:** TEXT
- **Description:** The email address defined for the Enterprise User for authentication purposes.

### EnterpriseSource

- **Field API Name:** `ssot__EnterpriseSource__c`
- **Data Type:** TEXT
- **Description:** The origin or system from which the User Email record was ingested.

### EnterpriseUserId

- **Field API Name:** `ssot__EnterpriseUserId__c`
- **Data Type:** TEXT
- **Description:** A reference to the associated Enterprise User for this email record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier assigned to each User Email record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EnterpriseUserId

- **Field API Name:** `KQ_EnterpriseUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnterpriseUserId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
