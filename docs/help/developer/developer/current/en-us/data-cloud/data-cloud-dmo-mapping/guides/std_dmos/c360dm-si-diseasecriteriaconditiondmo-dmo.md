---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd424587e34e48f432951ba4ace0d24deed0d98687eb85abbf9cf7c6af948ad9
title: Disease Criteria Condition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-diseasecriteriaconditiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diseasecriteriaconditiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08ffe53ced00d7971444d97985d44c6db69855450dcb13f86d162233d1776498
products:
  - Data 360
---
# Disease Criteria Condition DMO

## Object Properties

**Object API Name:** `ssot__DiseaseCriteriaCondition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConditionMatchRequirement](#conditionmatchrequirement)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DiseaseDefinitionCriteriaId](#diseasedefinitioncriteriaid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConditionMatchRequirement

- **Field API Name:** `ssot__ConditionMatchRequirement__c`
- **Data Type:** TEXT
- **Description:** The level of strictness required when matching the criteria condition.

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
- **Description:** The description of the disease definition criteria condition.

### DiseaseDefinitionCriteriaId

- **Field API Name:** `ssot__DiseaseDefinitionCriteriaId__c`
- **Data Type:** TEXT
- **Description:** The disease definition criteria associated with the disease definition criteria condition.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DiseaseCriteriaCondition record. Maximum size is 15 characters.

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
- **Description:** The name of the disease definition criteria condition.
