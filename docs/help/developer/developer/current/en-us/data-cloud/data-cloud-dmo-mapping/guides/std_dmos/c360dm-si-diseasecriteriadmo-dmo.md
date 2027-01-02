---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af0e0ffae20f2f9f5942064ab28a931a2484a0aaba0363ec00f1b7d382925f31
title: Disease Criteria DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-diseasecriteriadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diseasecriteriadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92ccb4e155852018be2c286dd82bd8d97f4d0927850d192252633b9334f46fa3
products:
  - Data 360
---
# Disease Criteria DMO

## Object Properties

**Object API Name:** `ssot__DiseaseCriteria__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DiseaseDefinitionId](#diseasedefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ParentCriteriaId](#parentcriteriaid)
- [Type](#type)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the disease definition criteria.

### DiseaseDefinitionId

- **Field API Name:** `ssot__DiseaseDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The disease definition associated with the disease definition criteria.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DiseaseCriteria record. Maximum size is 15 characters.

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
- **Description:** The name of the disease definition criteria.

### ParentCriteriaId

- **Field API Name:** `ssot__ParentCriteriaId__c`
- **Data Type:** TEXT
- **Description:** The parent criteria associated with disease definition criteria.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of the disease definition criteria, such as laboratory or epidemiologic linkage.
