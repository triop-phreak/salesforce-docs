---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af5135947de16a01327a7b26a3cca89924f1ee7af2cb8b0ca47943c7ab3ec62c
title: Loyalty Tier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltytierdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 579ebadca91c46db71ffd5af0f484243ec86ffdd136ec6de90fb083805a9e25c
products:
  - Data 360
---
# Loyalty Tier DMO

Levels of a Loyalty Program where member benefits increase at higher levels of the hierarchy.

## Object Properties

**Object API Name:** `ssot__LoyaltyTier__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyTierGroupId** has a FOREIGNKEY relationship with the [Loyalty Tier Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytiergroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyTierGroupId](#kq_loyaltytiergroupid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyTierGroupId](#loyaltytiergroupid)
- [MaximumEligibleBalanceNumber](#maximumeligiblebalancenumber)
- [MinimumEligibleBalanceNumber](#minimumeligiblebalancenumber)
- [Name](#name)
- [SequenceNumber](#sequencenumber)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of a Loyalty Tier.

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
- **Description:** Required. A unique, system-generated identifier for this LoyaltyTier record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyTierGroupId

- **Field API Name:** `KQ_LoyaltyTierGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTierGroupId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyTierGroupId

- **Field API Name:** `ssot__LoyaltyTierGroupId__c`
- **Data Type:** TEXT
- **Description:** Loyalty Programs may have multiple sets of benefit tiers organized into groups aligned to their objectives, for example Lifetime, Marketing and REgular.

### MaximumEligibleBalanceNumber

- **Field API Name:** `ssot__MaximumEligibleBalanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum balance that's required for a member to be eligible for the tier.

### MinimumEligibleBalanceNumber

- **Field API Name:** `ssot__MinimumEligibleBalanceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum balance that's required for a member to be eligible for the tier.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Tier.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Used to order Tiers within a Loyalty Tier Group.
