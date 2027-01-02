---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c93d8fb9312ec56ecbb5649ce0aa395e70fe7055eabace93cd9a6ef83ed416d9
title: Cnfg Item Type Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-cnfgitemtypedefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cnfgitemtypedefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddd35347b138aae36f61cedd7bad2a10fc5bd07151ec07241b496437448eb70d
products:
  - Data 360
---
# Cnfg Item Type Definition DMO

Represents the definition of a configuration item type. A configuration item type represents a category that is used to classify configuration items. The components share common characteristics. For example, server, application, and network device.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CnfgItemTypeDefinition_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CnfgItemTypeName](#cnfgitemtypename)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsArchived](#isarchived)
- [IsComponent](#iscomponent)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [ParentCnfgItemTypeDefId](#parentcnfgitemtypedefid)
- [RelatedCnfgItemTypesText](#relatedcnfgitemtypestext)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CnfgItemTypeName

- **Field API Name:** `CnfgItemTypeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cnfg item type name.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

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

### IsArchived

- **Field API Name:** `IsArchived__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is archived (true) or not (false).

### IsComponent

- **Field API Name:** `IsComponent__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is component (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### ParentCnfgItemTypeDefId

- **Field API Name:** `ParentCnfgItemTypeDefId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedCnfgItemTypesText

- **Field API Name:** `RelatedCnfgItemTypesText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related cnfg item types text.
