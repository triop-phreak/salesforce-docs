---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d16ddbc19c0acc2549e10145aef3cadc26fcc676a4bd4d0570d1d078ff7fb6be
title: Healthcare Provider NPI DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareprovidernpidmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareprovidernpidmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b69b7655c05042c7772f61cfcc1e5011109ae16f853ae607904fc492456c3525
products:
  - Data 360
---
# Healthcare Provider NPI DMO

## Object Properties

**Object API Name:** `ssot__HealthcareProviderNPI__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [HealthcareProviderId](#healthcareproviderid)
- [HealthcareProviderObject](#healthcareproviderobject)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [NationalProviderIdentifier](#nationalprovideridentifier)
- [NpiType](#npitype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** System from which the record was sourced.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this NPI is no longer effective.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this NPI is effective.

### HealthcareProviderId

- **Field API Name:** `ssot__HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Name of the practitioner, organization, facility that this NPI belongs to.

### HealthcareProviderObject

- **Field API Name:** `ssot__HealthcareProviderObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Healthcare Provider Object field record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareProviderNPI record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is active.

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Practitioner or facility name as listed in the NPI database.

### NationalProviderIdentifier

- **Field API Name:** `ssot__NationalProviderIdentifier__c`
- **Data Type:** TEXT
- **Description:** Ten-digit identifier for a provider from the National Plan and Provider Enumeration System.

### NpiType

- **Field API Name:** `ssot__NpiType__c`
- **Data Type:** TEXT
- **Description:** Identifies whether the NPI is for an individual or an organization.
