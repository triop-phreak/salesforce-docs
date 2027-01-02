---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73b898304d5eff0445ab8ed63ee3fa4f5ac62db5a6d7b4c34e0b213150649cb3
title: Loyalty Program Badge DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrambadgedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrambadgedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a7dabec7c2d84dcc2a967a4c5a3d5fa82265512c780ba5e0214a1060e8f26fc
products:
  - Data 360
---
# Loyalty Program Badge DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramBadge__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ValidityDurationUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [BadgeStatus](#badgestatus)
- [BadgeValidityType](#badgevaliditytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [ImageUrl](#imageurl)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ValidityDurationUOMId](#kq_validitydurationuomid)
- [LoyaltyProgramId](#loyaltyprogramid)
- [Name](#name)
- [StartDate](#startdate)
- [ValidityDurationQuantity](#validitydurationquantity)
- [ValidityDurationUOMId](#validitydurationuomid)
- [ValidityEndDate](#validityenddate)

### BadgeStatus

- **Field API Name:** `ssot__BadgeStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the loyalty program badge.

### BadgeValidityType

- **Field API Name:** `ssot__BadgeValidityType__c`
- **Data Type:** TEXT
- **Description:** The model used to determine the deration for which the badge is valid for a member.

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
- **Description:** Description of the program badge.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramBadge record. Maximum size is 15 characters.

### ImageUrl

- **Field API Name:** `ssot__ImageUrl__c`
- **Data Type:** TEXT
- **Description:** The URL of the image location for the loyalty program badge.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ValidityDurationUOMId

- **Field API Name:** `KQ_ValidityDurationUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ValidityDurationUOMId

### LoyaltyProgramId

- **Field API Name:** `ssot__LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program that's associated with the badge.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Program Badge.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.

### ValidityDurationQuantity

- **Field API Name:** `ssot__ValidityDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of days or months in the validity period.

### ValidityDurationUOMId

- **Field API Name:** `ssot__ValidityDurationUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the validity period.

### ValidityEndDate

- **Field API Name:** `ssot__ValidityEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the validity end date.
