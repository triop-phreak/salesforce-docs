---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e710cb2c08fe6614a98d3788cc77d63d507bfcab28d3202cc5b23d26a26543e3
title: Cnfg Item Attribute Value DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-cnfgitemattributevaluedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemattributevaluedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dbf98aaacc9d78f879165bf76857808c3d50a9c31ec9e7bc61abe151dc0a30b
products:
  - Data 360
---
# Cnfg Item Attribute Value DMO

Represents the run-time value for an attributes of a  Configuration Item.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CnfgItemAttributeValue_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CnfgItemAttributeId** has a FOREIGNKEY relationship with the [Cnfg Item Attribute DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemattributedmo-dmo.md) `Id` field.
- **ConfigurationItemId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.


## Fields

- [AttributeName](#attributename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CnfgItemAttributeId](#cnfgitemattributeid)
- [CnfgItemAttrValueName](#cnfgitemattrvaluename)
- [ConfigurationItemId](#configurationitemid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CnfgItemAttributeId](#kq_cnfgitemattributeid)
- [KQ_ConfigurationItemId](#kq_configurationitemid)
- [KQ_Id](#kq_id)
- [ValueText](#valuetext)

### AttributeName

- **Field API Name:** `AttributeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the attribute name.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CnfgItemAttributeId

- **Field API Name:** `CnfgItemAttributeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CnfgItemAttrValueName

- **Field API Name:** `CnfgItemAttrValueName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cnfg item attr value name.

### ConfigurationItemId

- **Field API Name:** `ConfigurationItemId__c`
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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CnfgItemAttributeId

- **Field API Name:** `KQ_CnfgItemAttributeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CnfgItemAttributeId

### KQ_ConfigurationItemId

- **Field API Name:** `KQ_ConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConfigurationItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ValueText

- **Field API Name:** `ValueText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the value text.
