---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f36fb2911de93142f463c22eb6b76c8720b1bd13869c14445f7e13f32a0fb7ea
title: Loyalty Tier Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltytierbenefitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierbenefitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 011c4cf545cad246aea30e6d0691e3efbad0c614714b0a86e7903ff365fed19a
products:
  - Data 360
---
# Loyalty Tier Benefit DMO

A Loyalty Benefit that is available in a specific Loyalty Member Tier.

## Object Properties

**Object API Name:** `ssot__LoyaltyTierBenefit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyBenefitId** has a FOREIGNKEY relationship with the [Loyalty Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltybenefitdmo-dmo.md) `Id` field.
- **LoyaltyTierId** has a FOREIGNKEY relationship with the [Loyalty Tier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyBenefitId](#kq_loyaltybenefitid)
- [KQ_LoyaltyTierId](#kq_loyaltytierid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyBenefitId](#loyaltybenefitid)
- [LoyaltyTierId](#loyaltytierid)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyTierBenefit record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyBenefitId

- **Field API Name:** `KQ_LoyaltyBenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyBenefitId

### KQ_LoyaltyTierId

- **Field API Name:** `KQ_LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTierId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyBenefitId

- **Field API Name:** `ssot__LoyaltyBenefitId__c`
- **Data Type:** TEXT
- **Description:** A perk or betterment that's  available to members of a Loyalty Program. Examples could include waived airline baggage fees, complimentary hotel stays, or a rental car upgrade.

### LoyaltyTierId

- **Field API Name:** `ssot__LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** A hierarchy of levels of a Loyalty Program where member benefits increase at higher levels of the hierarchy.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Tier Benefit.
