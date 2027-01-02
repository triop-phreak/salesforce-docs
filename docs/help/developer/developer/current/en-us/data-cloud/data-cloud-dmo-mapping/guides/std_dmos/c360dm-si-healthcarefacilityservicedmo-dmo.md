---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb37ecaab10cf3dde21c74c29d3c022f9f353254bd04ef85e394866c2c5da123
title: Healthcare Facility Service DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcarefacilityservicedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilityservicedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51f860710f80a5d1d6e8abd17abf8e01c92d5ae77117b4b75824864863c2b052
products:
  - Data 360
---
# Healthcare Facility Service DMO

## Object Properties

**Object API Name:** `ssot__HealthcareFacilityService__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthcareServiceId** has a FOREIGNKEY relationship with the [Healthcare Service DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareservicedmo-dmo.md) `Id` field.
- **HealthcareFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [HealthcareFacilityId](#healthcarefacilityid)
- [HealthcareServiceId](#healthcareserviceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_HealthcareFacilityId](#kq_healthcarefacilityid)
- [KQ_HealthcareServiceId](#kq_healthcareserviceid)
- [KQ_Id](#kq_id)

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
- **Description:** The date the Healthcare Facility began offering this service.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the Healthcare Facility stopped offering this service.

### HealthcareFacilityId

- **Field API Name:** `ssot__HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** The Healthcare Facility that offers this service.

### HealthcareServiceId

- **Field API Name:** `ssot__HealthcareServiceId__c`
- **Data Type:** TEXT
- **Description:** The healthcare service that's  offered.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareFacilityService record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this offering is active.

### KQ_HealthcareFacilityId

- **Field API Name:** `KQ_HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityId

### KQ_HealthcareServiceId

- **Field API Name:** `KQ_HealthcareServiceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareServiceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
