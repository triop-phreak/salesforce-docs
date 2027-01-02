---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18550a586ce524ace4bf10c684aa399c649135148b35e2048864af67e3d02bf8
title: Coupon Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-coupondefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb45af66687c9db0a20a6960602f4cfc97227aafb8f80b4e835573221ae4dab5
products:
  - Data 360
---
# Coupon Definition DMO

A model from which instances of coupons can be printed or sent electronically.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CouponDefinition_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [BusinessUnitIdentifier](#businessunitidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponCount](#couponcount)
- [CouponDefnName](#coupondefnname)
- [CouponListName](#couponlistname)
- [CouponUseType](#couponusetype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpirationDate](#expirationdate)
- [HasCaseSensitiveCode](#hascasesensitivecode)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCustomerSpecific](#iscustomerspecific)
- [IsNewCodePerAssignment](#isnewcodeperassignment)
- [IsProductSpecific](#isproductspecific)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [KQ_ProductId](#kq_productid)
- [MaxRedmPerCodeCount](#maxredmpercodecount)
- [MaxRedmPerCustCount](#maxredmpercustcount)
- [MaxRedmPerTimePeriodCount](#maxredmpertimeperiodcount)
- [PartyId](#partyid)
- [ProductId](#productid)
- [RedmTimePeriodCount](#redmtimeperiodcount)
- [Type](#type)
- [ValidFromDateTime](#validfromdatetime)
- [ValidToDateTime](#validtodatetime)
- [Value](#value)

### BusinessUnitIdentifier

- **Field API Name:** `BusinessUnitIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifier of the Business Unit that scopes this coupon list for multi-BU support. Stored as a plain identifier because no BusinessUnit DMO exists to key a true foreign key.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponCount

- **Field API Name:** `CouponCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of coupons created from this definition

### CouponDefnName

- **Field API Name:** `CouponDefnName__c`
- **Data Type:** TEXT
- **Description:** Name of the Coupon Definition

### CouponListName

- **Field API Name:** `CouponListName__c`
- **Data Type:** TEXT
- **Description:** User-facing coupon list name for Marketing coupon lists.

### CouponUseType

- **Field API Name:** `CouponUseType__c`
- **Data Type:** TEXT
- **Description:** Types of coupons include Single Code for many users; multiple codes on one coupon for one user; multiple codes on one coupon for multiple users.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExpirationDate

- **Field API Name:** `ExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** When coupons derived from this definition will expire

### HasCaseSensitiveCode

- **Field API Name:** `HasCaseSensitiveCode__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates the Scan Code for the coupon has a value that is case specific e.g. 10OFF and 10off are two different codes.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCustomerSpecific

- **Field API Name:** `IsCustomerSpecific__c`
- **Data Type:** BOOLEAN
- **Description:** True if coupons derived from this campaign may only be used by the customer to whom they were given.

### IsNewCodePerAssignment

- **Field API Name:** `IsNewCodePerAssignment__c`
- **Data Type:** BOOLEAN
- **Description:** When true, a new coupon code is assigned on every use; when false, an existing assigned code is reused.

### IsProductSpecific

- **Field API Name:** `IsProductSpecific__c`
- **Data Type:** BOOLEAN
- **Description:** True if coupons derived from this campaign can only be used for specific product(s)

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### MaxRedmPerCodeCount

- **Field API Name:** `MaxRedmPerCodeCount__c`
- **Data Type:** DOUBLE
- **Description:** How many times can the same code be used before the coupon is no longer valid e.g. can only use code 1 (per week)

### MaxRedmPerCustCount

- **Field API Name:** `MaxRedmPerCustCount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of coupon any individual customer is allowed to redeem.

### MaxRedmPerTimePeriodCount

- **Field API Name:** `MaxRedmPerTimePeriodCount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of coupon redemptions per customer, per time period

### PartyId

- **Field API Name:** `PartyId__c`
- **Data Type:** TEXT
- **Description:** The manufacturer of the item to which the coupon applies

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** What is intended to be sold e.g. goods, services, bundles, made to order products.

### RedmTimePeriodCount

- **Field API Name:** `RedmTimePeriodCount__c`
- **Data Type:** DOUBLE
- **Description:** The time period that recipients have to use the coupon

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Discriminator for coupon kind (Single-Code for Commerce, Multi-Code for Marketing lists).

### ValidFromDateTime

- **Field API Name:** `ValidFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** The first date that coupons derived from this definition are valid

### ValidToDateTime

- **Field API Name:** `ValidToDateTime__c`
- **Data Type:** DATETIME
- **Description:** The last date that coupons derived from this definition are valid

### Value

- **Field API Name:** `Value__c`
- **Data Type:** TEXT
- **Description:** Coupon value metadata for display (e.g. 20.00 for $20 Off). Not used in assignment logic.
