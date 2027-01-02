---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 072053f28fc2ea05f1662893d0e3335382eed8be954706ad2975c5fec531ebac
title: Knowledge Article DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-knowledgearticledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53baa987bf1e3caf061f6df2315350653544dcc1c3428dc99b899ad0dfe14d2d
products:
  - Data 360
---
# Knowledge Article DMO

## Object Properties

**Object API Name:** `ssot__KnowledgeArticle__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ArticleNumber](#articlenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FirstPublishedDateTime](#firstpublisheddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastPublishedDateTime](#lastpublisheddatetime)

### ArticleNumber

- **Field API Name:** `ssot__ArticleNumber__c`
- **Data Type:** TEXT
- **Description:** The             unique number automatically assigned to the article             when it's created. You can't change the format or             value for this field.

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

### FirstPublishedDateTime

- **Field API Name:** `ssot__FirstPublishedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the first published date time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this KnowledgeArticle record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastPublishedDateTime

- **Field API Name:** `ssot__LastPublishedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last published date time.
