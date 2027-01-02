---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba8c203e3e0980d4960f222d61e15807373ff4b4f5d8b791593b8d981c443b06
title: Content Taxonomy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contenttaxonomydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0019b5ec86e072b7d97c36fa688154cc0f76f94e018bef287b768cca0f1dcb28
products:
  - Data 360
---
# Content Taxonomy DMO

The Content Taxonomy DMO represents a broad taxonomy classification, one level below the Content Taxonomy Model DMO. For example, a car dealership taxonomy model can contain taxonomies for Mercedes and BMW.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ContentTaxonomy_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContentTaxonomyModelId** has a FOREIGNKEY relationship with the [Content Taxonomy Model DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomymodeldmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentTaxonomyModelId](#contenttaxonomymodelid)
- [ContentTaxonomyName](#contenttaxonomyname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContentTaxonomyModelId](#kq_contenttaxonomymodelid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentTaxonomyModelId

- **Field API Name:** `ContentTaxonomyModelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContentTaxonomyName

- **Field API Name:** `ContentTaxonomyName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the content taxonomy name.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContentTaxonomyModelId

- **Field API Name:** `KQ_ContentTaxonomyModelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentTaxonomyModelId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
