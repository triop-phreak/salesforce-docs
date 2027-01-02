---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70010b20a52737ee3c0155519c7b7deead536930502dd4479f643a83c7db1d81
title: Document Clause Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-documentclausesetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentclausesetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: effb3021e57eeb6523fd5700a40911bc86381ee8278c188bb24f145206982a49
products:
  - Data 360
---
# Document Clause Set DMO

## Object Properties

**Object API Name:** `ssot__DocumentClauseSet__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultLanguage](#defaultlanguage)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerReferenceObject](#ownerreferenceobject)
- [Status](#status)

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The category of the clause set.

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

### DefaultLanguage

- **Field API Name:** `ssot__DefaultLanguage__c`
- **Data Type:** TEXT
- **Description:** The default language of the clause set.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DocumentClauseSet record. Maximum size is 15 characters.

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
- **Description:** Name of the document clause set.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** Owner of that particular Clause Set.

### OwnerReferenceObject

- **Field API Name:** `ssot__OwnerReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Owner of that particular clause and Clause Set.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the clause set such as Draft, Active, or Archived.
