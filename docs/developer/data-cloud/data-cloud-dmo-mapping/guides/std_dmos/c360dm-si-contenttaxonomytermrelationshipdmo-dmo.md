---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12e8726517e78e7675346a74220a161901bd61dc7ba612fee88334c01d0b78f6
title: Content Taxonomy Term Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contenttaxonomytermrelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomytermrelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14697c0253747b2a5dda91e9a2d2afcb2d3406978ca608ec5c149ab8f4b68538
products:
  - Data 360
---
# Content Taxonomy Term Relationship DMO

The Content Taxonomy Term Relationship DMO represents the relationships between taxonomy terms. For example, the term "Brands" can have a "broader than" relationship with car brands such as Mercedes-Benz or Toyota.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ContentTaxonomyTermRelationship_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContentTaxonomyId** has a FOREIGNKEY relationship with the [Content Taxonomy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomydmo-dmo.md) `Id` field.
- **ContentTaxonomyTermId** has a FOREIGNKEY relationship with the [Content Taxonomy Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomytermdmo-dmo.md) `Id` field.
- **RelatedContentTaxonomyTermId** has a FOREIGNKEY relationship with the [Content Taxonomy Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomytermdmo-dmo.md) `Id` field.
- **ContentTaxonomyTermRelTypeId** has a FOREIGNKEY relationship with the [Content Taxonomy Term Rel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomytermreltypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentTaxonomyId](#contenttaxonomyid)
- [ContentTaxonomyTermId](#contenttaxonomytermid)
- [ContentTaxonomyTermRelTypeId](#contenttaxonomytermreltypeid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContentTaxonomyId](#kq_contenttaxonomyid)
- [KQ_ContentTaxonomyTermId](#kq_contenttaxonomytermid)
- [KQ_ContentTaxonomyTermRelTypeId](#kq_contenttaxonomytermreltypeid)
- [KQ_Id](#kq_id)
- [KQ_RelatedContentTaxonomyTermId](#kq_relatedcontenttaxonomytermid)
- [RelatedContentTaxonomyTermId](#relatedcontenttaxonomytermid)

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

### ContentTaxonomyTermRelTypeId

- **Field API Name:** `ContentTaxonomyTermRelTypeId__c`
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

### KQ_ContentTaxonomyTermRelTypeId

- **Field API Name:** `KQ_ContentTaxonomyTermRelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentTaxonomyTermRelTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedContentTaxonomyTermId

- **Field API Name:** `KQ_RelatedContentTaxonomyTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedContentTaxonomyTermId

### RelatedContentTaxonomyTermId

- **Field API Name:** `RelatedContentTaxonomyTermId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
