---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d267c50d552ae4eab36892ae2aca16456fdc979b1d895a8a6b5464142c10ff0e
title: Content Taxonomy Term Rel Object DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contenttaxonomytermrelobjectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomytermrelobjectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23ae4bee3c47a1daf88a83deeaf51b3f3bc022728edc668a051a1928d0dccd23
products:
  - Data 360
---
# Content Taxonomy Term Rel Object DMO

The Content Taxonomy Term Related Object DMO represents the relationship between digital content or electronic media and a taxonomy term. For example, the term "Mercedes" can be assigned to an image of a Mercedes vehicle or to a news article about Mercedes.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ContentTaxonomyTermRelObject_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContentTaxonomyTermId** has a FOREIGNKEY relationship with the [Content Taxonomy Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contenttaxonomytermdmo-dmo.md) `Id` field.
- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **ElectronicMediaId** has a FOREIGNKEY relationship with the [Electronic Media DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electronicmediadmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentTaxonomyTermId](#contenttaxonomytermid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentId](#digitalcontentid)
- [ElectronicMediaId](#electronicmediaid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContentTaxonomyTermId](#kq_contenttaxonomytermid)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_ElectronicMediaId](#kq_electronicmediaid)
- [KQ_Id](#kq_id)
- [TermUsageType](#termusagetype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### DigitalContentId

- **Field API Name:** `DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ElectronicMediaId

- **Field API Name:** `ElectronicMediaId__c`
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

### KQ_ContentTaxonomyTermId

- **Field API Name:** `KQ_ContentTaxonomyTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentTaxonomyTermId

### KQ_DigitalContentId

- **Field API Name:** `KQ_DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentId

### KQ_ElectronicMediaId

- **Field API Name:** `KQ_ElectronicMediaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ElectronicMediaId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### TermUsageType

- **Field API Name:** `TermUsageType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the term usage type.
