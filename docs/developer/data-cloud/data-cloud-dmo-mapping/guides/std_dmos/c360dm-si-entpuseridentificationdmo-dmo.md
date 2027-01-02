---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6571cd7097eb6e67e516357d13309c85e6b0891fbfd16485289c3255342f27c
title: Enterprise User Identification DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-entpuseridentificationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-entpuseridentificationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d47d228ab4476dabcd160a8fccb1a622bfd8dd4cd00d2a758ee4222053187149
products:
  - Data 360
---
# Enterprise User Identification DMO

## Object Properties

**Object API Name:** `ssot__EntpUserIdentification__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EnterpriseUserId** has a FOREIGNKEY relationship with the [Enterprise User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-entpuserdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnterpriseSource](#enterprisesource)
- [EnterpriseUserId](#enterpriseuserid)
- [EnterpriseUserIdentificationType](#enterpriseuseridentificationtype)
- [EnterpriseUserIdentificationValText](#enterpriseuseridentificationvaltext)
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

### EnterpriseSource

- **Field API Name:** `ssot__EnterpriseSource__c`
- **Data Type:** TEXT
- **Description:** The origin or system from which the User Identification record was ingested.

### EnterpriseUserId

- **Field API Name:** `ssot__EnterpriseUserId__c`
- **Data Type:** TEXT
- **Description:** A reference to the associated Enterprise User for this identification record.

### EnterpriseUserIdentificationType

- **Field API Name:** `ssot__EnterpriseUserIdentificationType__c`
- **Data Type:** TEXT
- **Description:** The type of identification used for the Enterprise User, such as username, alias, or federated ID.

### EnterpriseUserIdentificationValText

- **Field API Name:** `ssot__EnterpriseUserIdentificationValText__c`
- **Data Type:** TEXT
- **Description:** The actual value of the identification type, such as the specific username, alias, or federated ID.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier assigned to each User Identification record.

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
