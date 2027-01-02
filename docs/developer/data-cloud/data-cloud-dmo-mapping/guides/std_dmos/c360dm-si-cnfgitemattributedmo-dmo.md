---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93477c6ca7abaef1807e8a25388f3de51fe08a20d5b2d8398bceb26f2608fa58
title: Cnfg Item Attribute DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-cnfgitemattributedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemattributedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 236287c89aa6c038128447bd7b6f2df3a797b128b2bc6befc719960b81a432e0
products:
  - Data 360
---
# Cnfg Item Attribute DMO

Represents the attributes for a Configuration Item. Ex - Server CI may have attributes like Hostname, Number of Nodes etc

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CnfgItemAttribute_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConfigurationItemId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.
- **ConfigurationItemTypeId** has a FOREIGNKEY relationship with the [Cnfg Item Type Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemtypedefinitiondmo-dmo.md) `Id` field.


## Fields

- [AttributeName](#attributename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CnfgItemAttributeName](#cnfgitemattributename)
- [ConfigurationItemId](#configurationitemid)
- [ConfigurationItemTypeId](#configurationitemtypeid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataType](#datatype)
- [ExternalCnfgItemAttrIdentifier](#externalcnfgitemattridentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCustom](#iscustom)
- [IsRequired](#isrequired)
- [KQ_ConfigurationItemId](#kq_configurationitemid)
- [KQ_ConfigurationItemTypeId](#kq_configurationitemtypeid)
- [KQ_Id](#kq_id)

### AttributeName

- **Field API Name:** `AttributeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the attribute name.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CnfgItemAttributeName

- **Field API Name:** `CnfgItemAttributeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cnfg item attribute name.

### ConfigurationItemId

- **Field API Name:** `ConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ConfigurationItemTypeId

- **Field API Name:** `ConfigurationItemTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataType

- **Field API Name:** `DataType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data type.

### ExternalCnfgItemAttrIdentifier

- **Field API Name:** `ExternalCnfgItemAttrIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external cnfg item attr identifier.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCustom

- **Field API Name:** `IsCustom__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is custom (true) or not (false).

### IsRequired

- **Field API Name:** `IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is required (true) or not (false).

### KQ_ConfigurationItemId

- **Field API Name:** `KQ_ConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConfigurationItemId

### KQ_ConfigurationItemTypeId

- **Field API Name:** `KQ_ConfigurationItemTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConfigurationItemTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
