---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a26f7a0050802de300599deb36663cff0965ab4ca1426a3058236cf27757f5b
title: Knowledge Article Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-knowledgearticlecategorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticlecategorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07892f8c0aa8f231eac9861daea8055ad4c9e6e7fb20396bbfde183b1489fefb
products:
  - Data 360
---
# Knowledge Article Category DMO

## Object Properties

**Object API Name:** `ssot__KnowledgeArticleCategory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **KnowledgeArticleVersionId** has a FOREIGNKEY relationship with the [Knowledge Article Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticleversiondmo-dmo.md) `Id` field.
- **CategoryId** has a FOREIGNKEY relationship with the [Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-categorydmo-dmo.md) `Id` field.


## Fields

- [CategoryId](#categoryid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KnowledgeArticleVersionId](#knowledgearticleversionid)
- [KQ_CategoryId](#kq_categoryid)
- [KQ_Id](#kq_id)
- [KQ_KnowledgeArticleVersionId](#kq_knowledgearticleversionid)
- [Name](#name)

### CategoryId

- **Field API Name:** `ssot__CategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** Required. A unique, system-generated identifier for this KnowledgeArticleCategory record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KnowledgeArticleVersionId

- **Field API Name:** `ssot__KnowledgeArticleVersionId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated knowledge article version.

### KQ_CategoryId

- **Field API Name:** `KQ_CategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CategoryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_KnowledgeArticleVersionId

- **Field API Name:** `KQ_KnowledgeArticleVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for KnowledgeArticleVersionId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the knowldege article category.
