---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2190ee8c1ed9136d7d0c007481ba7950bf764503cb4e517fd70573384f2e8848
title: Content Taxonomy Term Rel Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contenttaxonomytermreltypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomytermreltypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c95bec8a9afa172c3e3736da134ab36663985258c14901bfab3acaac089d6c4b
products:
  - Data 360
---
# Content Taxonomy Term Rel Type DMO

The Content Taxonomy Term Relationship Type DMO represents the type of relationship between taxonomy terms. For example, "Parent" describes a hierarchical relationship type. For example, car is the parent of the sedan taxonomy term. "Synonym" describes taxonomy terms that are synonyms, such as motor and engine. "Made of" describes the material that an item is made of.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ContentTaxonomyTermRelType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContentTaxonomyModelId** has a FOREIGNKEY relationship with the [Content Taxonomy Model DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomymodeldmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentTaxonomyModelId](#contenttaxonomymodelid)
- [ContentTaxonomyTermRelCategory](#contenttaxonomytermrelcategory)
- [ContentTaxonomyTermRelTypeName](#contenttaxonomytermreltypename)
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

### ContentTaxonomyTermRelCategory

- **Field API Name:** `ContentTaxonomyTermRelCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the content taxonomy term rel category.

### ContentTaxonomyTermRelTypeName

- **Field API Name:** `ContentTaxonomyTermRelTypeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the content taxonomy term rel type name.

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
