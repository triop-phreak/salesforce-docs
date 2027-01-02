---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec7b9e37900bca9118d254463a81543c1af03620dbcbedffcaf37f0a629bcabc
title: Healthcare Provider Taxonomy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareprovidertaxonomydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareprovidertaxonomydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ebc6db63a5a78d2377ead0f28c50271d524b9e9cf5a1ce123eaaaad83e31708
products:
  - Data 360
---
# Healthcare Provider Taxonomy DMO

## Object Properties

**Object API Name:** `ssot__HealthcareProviderTaxonomy__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **HealthcareTaxonomyId** has a FOREIGNKEY relationship with the [Healthcare Taxonomy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcaretaxonomydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [HealthcareProviderId](#healthcareproviderid)
- [HealthcareTaxonomyId](#healthcaretaxonomyid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsPrimaryTaxonomy](#isprimarytaxonomy)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_HealthcareTaxonomyId](#kq_healthcaretaxonomyid)
- [KQ_Id](#kq_id)
- [Name](#name)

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

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this taxonomy is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this taxonomy is no longer effective.

### HealthcareProviderId

- **Field API Name:** `ssot__HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Lookup to the practitioner in the contact record.

### HealthcareTaxonomyId

- **Field API Name:** `ssot__HealthcareTaxonomyId__c`
- **Data Type:** TEXT
- **Description:** Lookup to the care taxonomy record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareProviderTaxonomy record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is active.

### IsPrimaryTaxonomy

- **Field API Name:** `ssot__IsPrimaryTaxonomy__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this is the provider's primary taxonomy.

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_HealthcareTaxonomyId

- **Field API Name:** `KQ_HealthcareTaxonomyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareTaxonomyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the taxonomy.
