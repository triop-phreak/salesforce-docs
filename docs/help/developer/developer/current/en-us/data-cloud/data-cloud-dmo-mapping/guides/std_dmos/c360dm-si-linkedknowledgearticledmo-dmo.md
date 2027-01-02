---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f789b6d7e25c6432a1c711bee6e58b285b8fc5ee703b339b1dd607c36470495d
title: Linked Knowledge Article DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-linkedknowledgearticledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-linkedknowledgearticledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ab883a5ab5a987d8e9fa7ab6228f741b3f643aace997dc97b3a739c3c4f0e23
products:
  - Data 360
---
# Linked Knowledge Article DMO

## Object Properties

**Object API Name:** `ssot__LinkedKnowledgeArticle__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LinkedReferenceId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.
- **LinkedReferenceId** has a FOREIGNKEY relationship with the [Work Order Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderitemdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LinkedReferenceId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **KnowledgeArticleVersionId** has a FOREIGNKEY relationship with the [Knowledge Article Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticleversiondmo-dmo.md) `Id` field.
- **KnowledgeArticleId** has a FOREIGNKEY relationship with the [Knowledge Article DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticledmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KnowledgeArticleId](#knowledgearticleid)
- [KnowledgeArticleVersionId](#knowledgearticleversionid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_KnowledgeArticleId](#kq_knowledgearticleid)
- [KQ_KnowledgeArticleVersionId](#kq_knowledgearticleversionid)
- [KQ_LinkedReferenceId](#kq_linkedreferenceid)
- [LinkedReferenceId](#linkedreferenceid)
- [LinkedReferenceObject](#linkedreferenceobject)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Required. A unique, system-generated identifier for this LinkedKnowledgeArticle record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KnowledgeArticleId

- **Field API Name:** `ssot__KnowledgeArticleId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Knowledge article attached to the record. Label is Knowledge Article ID. This is a One to One (1:1) relationship field. LinkedKnowledgeArticles is the relationship name and Knowledge Article is the referenced object. Maximum size is 15 characters.

### KnowledgeArticleVersionId

- **Field API Name:** `ssot__KnowledgeArticleVersionId__c`
- **Data Type:** TEXT
- **Description:** The version of the Knowledge article attached to the record. This field lists the title of the attached version and links to the version. Label is Article Version. When you attach an article to a work order, that version of the article stays associated with the work order, even if later versions are published. If needed, you can detach and reattach an article to a work order to link the latest version. This is a One to One (1:1) relationship field. LinkedKnowledgeArticles is the relationship name and Knowledge Article Version is the referenced object. Maximum size is 15 characters.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_KnowledgeArticleId

- **Field API Name:** `KQ_KnowledgeArticleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for KnowledgeArticleId

### KQ_KnowledgeArticleVersionId

- **Field API Name:** `KQ_KnowledgeArticleVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for KnowledgeArticleVersionId

### KQ_LinkedReferenceId

- **Field API Name:** `KQ_LinkedReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LinkedReferenceId

### LinkedReferenceId

- **Field API Name:** `ssot__LinkedReferenceId__c`
- **Data Type:** TEXT
- **Description:** The ID of the record that the Knowledge article is attached to. The label in the user interface is Linked Record ID. Maximum size is 15 characters.

### LinkedReferenceObject

- **Field API Name:** `ssot__LinkedReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Read only. The type of record that the Knowledge article is attached to, such as a work order. Label is Linked Object Type.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The title of the article. Label is Article Title. Maximum size is 255 characters.
