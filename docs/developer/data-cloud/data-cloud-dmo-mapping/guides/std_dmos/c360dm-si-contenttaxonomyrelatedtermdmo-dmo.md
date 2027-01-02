---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cd7eedc29c0208c2c6a4681de08718c74beefde33a4ca131436a9949b466f7d
title: Content Taxonomy Related Term DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contenttaxonomyrelatedtermdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomyrelatedtermdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5acb1e2ff57a2efa08d5e1c61186b8c66fd9a56db456170f9328630a5bc44e33
products:
  - Data 360
---
# Content Taxonomy Related Term DMO

The Content Taxonomy Related Term DMO represents the relationship between a taxonomy term and the taxonomy that the term belongs to.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ContentTaxonomyRelatedTerm_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContentTaxonomyId** has a FOREIGNKEY relationship with the [Content Taxonomy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomydmo-dmo.md) `Id` field.
- **ContentTaxonomyTermId** has a FOREIGNKEY relationship with the [Content Taxonomy Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomytermdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentTaxonomyId](#contenttaxonomyid)
- [ContentTaxonomyTermId](#contenttaxonomytermid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContentTaxonomyId](#kq_contenttaxonomyid)
- [KQ_ContentTaxonomyTermId](#kq_contenttaxonomytermid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentTaxonomyId

- **Field API Name:** `ContentTaxonomyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContentTaxonomyTermId

- **Field API Name:** `ContentTaxonomyTermId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### KQ_ContentTaxonomyId

- **Field API Name:** `KQ_ContentTaxonomyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentTaxonomyId

### KQ_ContentTaxonomyTermId

- **Field API Name:** `KQ_ContentTaxonomyTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentTaxonomyTermId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
