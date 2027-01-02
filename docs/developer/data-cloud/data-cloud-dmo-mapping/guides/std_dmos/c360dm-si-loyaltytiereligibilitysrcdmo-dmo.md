---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d34f8a0b8f6ddacd9b1a338e7f88584b5bee70a47af2afa27c31e2f7deb5caf
title: Loyalty Tier Eligibility Src DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltytiereligibilitysrcdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytiereligibilitysrcdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 785a691f74403ddc2b14bf88513f43886cff406d36e3edc5492c885311b7c76a
products:
  - Data 360
---
# Loyalty Tier Eligibility Src DMO

Represents the customer groups that are eligible for club membership.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LoyaltyTierEligibilitySrc_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyTierId** has a FOREIGNKEY relationship with the [Loyalty Tier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierdmo-dmo.md) `Id` field.
- **SourceReferenceRecordId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **SourceReferenceRecordId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **SourceReferenceRecordId** has a FOREIGNKEY relationship with the [Actionable List DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionablelistdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyTierId](#kq_loyaltytierid)
- [KQ_SourceReferenceRecordId](#kq_sourcereferencerecordid)
- [LoyaltyTierId](#loyaltytierid)
- [SourceReferenceObject](#sourcereferenceobject)
- [SourceReferenceRecordId](#sourcereferencerecordid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyTierId

- **Field API Name:** `KQ_LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTierId

### KQ_SourceReferenceRecordId

- **Field API Name:** `KQ_SourceReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceReferenceRecordId

### LoyaltyTierId

- **Field API Name:** `LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SourceReferenceObject

- **Field API Name:** `SourceReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source reference object.

### SourceReferenceRecordId

- **Field API Name:** `SourceReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
