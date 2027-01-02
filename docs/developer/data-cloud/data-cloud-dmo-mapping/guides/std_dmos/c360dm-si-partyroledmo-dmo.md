---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1a710a34412cec23df571dee945ab3a91842c0749ec3487af6cff24c767c957
title: Party Role DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyroledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyroledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e46de5f85f233ee82fd4438c75d8dffc6fb2d32bb7dbc2b83b501476663ab11
products:
  - Data 360
---
# Party Role DMO

## Object Properties

**Object API Name:** `ssot__PartyRole__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyRoleTypeId** has a FOREIGNKEY relationship with the [Party Role Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyroletypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PartyRoleTypeId](#kq_partyroletypeid)
- [Name](#name)
- [Party](#party)
- [PartyRoleTypeId](#partyroletypeid)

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
- **Description:** Required. A unique, system-generated identifier for this PartyRole record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyRoleTypeId

- **Field API Name:** `KQ_PartyRoleTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyRoleTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Party Role.

### Party

- **Field API Name:** `ssot__Party__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the party.

### PartyRoleTypeId

- **Field API Name:** `ssot__PartyRoleTypeId__c`
- **Data Type:** TEXT
- **Description:** Defines which subtype of Party Role a given instance is. For example, Customer or Supplier.
