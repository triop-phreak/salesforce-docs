---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff1adf851faf97ad35ee46f657abf2e238b27ad494db1802f5e19294682837d5
title: Healthcare Taxonomy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcaretaxonomydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcaretaxonomydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c21b5997290306e0d35a5ff6230d4f51cbab082d3becb2f2d95ab58bc0d16b50
products:
  - Data 360
---
# Healthcare Taxonomy DMO

## Object Properties

**Object API Name:** `ssot__HealthcareTaxonomy__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [Name](#name)
- [TaxonomyCode](#taxonomycode)
- [TaxonomyType](#taxonomytype)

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
- **Description:** Description of the taxonomy.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this taxonmy is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this taxonomy is no longer effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareTaxonomy record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is active.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Taxonomy master record.

### TaxonomyCode

- **Field API Name:** `ssot__TaxonomyCode__c`
- **Data Type:** TEXT
- **Description:** Code for the taxonomy.

### TaxonomyType

- **Field API Name:** `ssot__TaxonomyType__c`
- **Data Type:** TEXT
- **Description:** Required. The type of healthcare taxonomy. Maximum size is 15 characters.
