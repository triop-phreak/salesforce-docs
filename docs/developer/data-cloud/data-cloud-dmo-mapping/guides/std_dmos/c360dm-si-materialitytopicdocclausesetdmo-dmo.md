---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c2e16e599b4a92a7d1b181f7eca9f0c90078c9f6b8e83be990785a8ced09f6b
title: Materiality Topic Document Clause Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-materialitytopicdocclausesetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-materialitytopicdocclausesetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9103657f5711e52fa6942b59214da0d7490c9df04bf8084b805b89bfc426bf7
products:
  - Data 360
---
# Materiality Topic Document Clause Set DMO

## Object Properties

**Object API Name:** `ssot__MaterialityTopicDocClauseSet__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DocumentClauseSetId** has a FOREIGNKEY relationship with the [Document Clause Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentclausesetdmo-dmo.md) `Id` field.
- **MaterialityTopicId** has a FOREIGNKEY relationship with the [Materiality Topic DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-materialitytopicdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DocumentClauseSetId](#documentclausesetid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DocumentClauseSetId](#kq_documentclausesetid)
- [KQ_Id](#kq_id)
- [KQ_MaterialityTopicId](#kq_materialitytopicid)
- [MaterialityTopicId](#materialitytopicid)
- [Name](#name)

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

### DocumentClauseSetId

- **Field API Name:** `ssot__DocumentClauseSetId__c`
- **Data Type:** TEXT
- **Description:** The document clause set associated with the record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this MaterialityTopicDocClauseSet record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DocumentClauseSetId

- **Field API Name:** `KQ_DocumentClauseSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DocumentClauseSetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MaterialityTopicId

- **Field API Name:** `KQ_MaterialityTopicId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MaterialityTopicId

### MaterialityTopicId

- **Field API Name:** `ssot__MaterialityTopicId__c`
- **Data Type:** TEXT
- **Description:** The materiality topic associated with the record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the materiality topic document clause.
