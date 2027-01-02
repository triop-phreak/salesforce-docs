---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffc1f96f8245560a6d422ccb916c401d40722bc8ceae5b0ac99f484e89f527cc
title: Enrollment Eligibility Criteria DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-enrollmenteligibilitycriteriadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-enrollmenteligibilitycriteriadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: facac5becbb49cf17ce4b2fba8632536b02b8e0912dde64cafe11ed033c66de4
products:
  - Data 360
---
# Enrollment Eligibility Criteria DMO

## Object Properties

**Object API Name:** `ssot__EnrollmentEligibilityCriteria__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EnrollmentlEligibilityCriteriaStatus](#enrollmentleligibilitycriteriastatus)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PublishingAuthorityName](#publishingauthorityname)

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
- **Description:** A comprehensive description of the enrollment eligibility criteria.

### EnrollmentlEligibilityCriteriaStatus

- **Field API Name:** `ssot__EnrollmentlEligibilityCriteriaStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a Enrollment Eligibility Criteria record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EnrollmentEligibilityCriteria record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** A short name for the enrollment eligibility criteria.

### PublishingAuthorityName

- **Field API Name:** `ssot__PublishingAuthorityName__c`
- **Data Type:** TEXT
- **Description:** The name of the organization or person who has published the eligibility criteria.
