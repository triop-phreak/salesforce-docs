---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e136c078a9f7d37585ef1b319a964d7ca17bd7530234f1f97e1d7a96ab768db9
title: Network Referenced Object DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-networkreferencedobjectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-networkreferencedobjectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b19eed4e1451042732d1047adfa8e9db4f0ac6f29ad45ecb9ad669bdc1408d9
products:
  - Data 360
---
# Network Referenced Object DMO

## Object Properties

**Object API Name:** `ssot__NetworkReferencedObject__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **NetworkId** has a FOREIGNKEY relationship with the [Network DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-networkdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_NetworkId](#kq_networkid)
- [Name](#name)
- [NetworkId](#networkid)
- [ReferencedObjectId](#referencedobjectid)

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
- **Description:** Required. A unique, system-generated identifier for this NetworkReferencedObject record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_NetworkId

- **Field API Name:** `KQ_NetworkId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for NetworkId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Network Reference Object.

### NetworkId

- **Field API Name:** `ssot__NetworkId__c`
- **Data Type:** TEXT
- **Description:** The network record associated with a network object association.

### ReferencedObjectId

- **Field API Name:** `ssot__ReferencedObjectId__c`
- **Data Type:** TEXT
- **Description:** The object record associated with a network object association.
