---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5e32a1c1428974da4da52fda80b4dc14dde81e5626e2b6028e00016bf6c5134
title: Healthcare Provider Service DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareproviderservicedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderservicedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e356a6a285dd0cb14b556380d95665e17a6cea662ed94d56b007cd2c125ed18
products:
  - Data 360
---
# Healthcare Provider Service DMO

## Object Properties

**Object API Name:** `ssot__HealthcareProviderService__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthcareServiceId** has a FOREIGNKEY relationship with the [Healthcare Service DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareservicedmo-dmo.md) `Id` field.
- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HealthcareProviderId](#healthcareproviderid)
- [HealthcareProviderObject](#healthcareproviderobject)
- [HealthcareServiceId](#healthcareserviceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_HealthcareServiceId](#kq_healthcareserviceid)
- [KQ_Id](#kq_id)
- [ServiceEffectiveFromDate](#serviceeffectivefromdate)
- [ServiceEffectiveToDate](#serviceeffectivetodate)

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

### HealthcareProviderId

- **Field API Name:** `ssot__HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** The Healthcare Provider or Healthcare Practitioner that offers this service.

### HealthcareProviderObject

- **Field API Name:** `ssot__HealthcareProviderObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Healthcare Provider Object field record.

### HealthcareServiceId

- **Field API Name:** `ssot__HealthcareServiceId__c`
- **Data Type:** TEXT
- **Description:** The healthcare service that's  offered.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareProviderService record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this offering is active.

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_HealthcareServiceId

- **Field API Name:** `KQ_HealthcareServiceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareServiceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ServiceEffectiveFromDate

- **Field API Name:** `ssot__ServiceEffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the Healthcare Provider or Healthcare Practitioner Facility or Facility began offering this service.

### ServiceEffectiveToDate

- **Field API Name:** `ssot__ServiceEffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the Healthcare Provider or Healthcare Practitioner Facility or Facility stopped offering this service.
