---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6bc1100dcca43ece46d71c94fbe10e05fa892c7fe4263eb179e6f0b7bcad93b
title: Healthcare Service DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareservicedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareservicedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 611f87f069e9c3aa9a7a304e5b8e23dc8c5803dea2b483172dc231c248dabe65
products:
  - Data 360
---
# Healthcare Service DMO

## Object Properties

**Object API Name:** `ssot__HealthcareService__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAppointmentRequired](#isappointmentrequired)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ReferralMethod](#referralmethod)
- [ServiceProvision](#serviceprovision)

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
- **Description:** The description of the healthcare service.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareService record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAppointmentRequired

- **Field API Name:** `ssot__IsAppointmentRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether an appointment is required for access to this service.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the healthcare service offered by the provider.

### ReferralMethod

- **Field API Name:** `ssot__ReferralMethod__c`
- **Data Type:** TEXT
- **Description:** The referral method for the service.

### ServiceProvision

- **Field API Name:** `ssot__ServiceProvision__c`
- **Data Type:** TEXT
- **Description:** The conditions under which the service is provided. Possible values are Free, Discount Available, Fees Apply.
