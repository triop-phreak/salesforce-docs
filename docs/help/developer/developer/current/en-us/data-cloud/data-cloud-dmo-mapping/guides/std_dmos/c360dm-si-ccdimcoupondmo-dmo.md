---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29e0f0633f6e8052109b74a8dcd4fe22dd34951b3cc534ec1f97b4c07298421d
title: Cc Dim Coupon DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimcoupondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcoupondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b4314b897b16a77db91fcf05721c9f29fb8ae18735e656768b854712fd723ee
products:
  - Data 360
---
# Cc Dim Coupon DMO

This DMO provides details about coupons.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimCoupon_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodesCount](#codescount)
- [CouponType](#coupontype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsEnabled](#isenabled)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [NaturalCouponId](#naturalcouponid)
- [RedemptionLimit](#redemptionlimit)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodesCount

- **Field API Name:** `CodesCount__c`
- **Data Type:** DOUBLE
- **Description:** Total number of coupon codes available.

### CouponType

- **Field API Name:** `CouponType__c`
- **Data Type:** TEXT
- **Description:** Type of coupon (for example, "Percentage", "Fixed Amount").

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of the coupon.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a coupon.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsEnabled

- **Field API Name:** `IsEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the coupon is enabled.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastUpdatedDateTime

- **Field API Name:** `LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the coupon record was last updated.

### NaturalCouponId

- **Field API Name:** `NaturalCouponId__c`
- **Data Type:** TEXT
- **Description:** Natural key of the coupon, representing the id of the coupon in the source system.

### RedemptionLimit

- **Field API Name:** `RedemptionLimit__c`
- **Data Type:** DOUBLE
- **Description:** Maximum number of redemptions allowed per coupon code.
