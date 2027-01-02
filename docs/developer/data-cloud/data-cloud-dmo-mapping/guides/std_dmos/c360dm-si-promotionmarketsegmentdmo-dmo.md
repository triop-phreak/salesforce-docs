---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d63451d39e56eb9f960ae04f6b99d07954871a56fd88b45814d3410c9372223
title: Promotion Market Segment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionmarketsegmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionmarketsegmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69f8a5356ff701db973ffb6ea79d6d1632957b42dd108efebc6e6cfc5a347d0c
products:
  - Data 360
---
# Promotion Market Segment DMO

Represents the association between a promotion and a market segment, indicating whether the segment is included in or excluded from the promotion.

## Object Properties

**Object API Name:** `ssot__PromotionMarketSegment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsExcluded](#isexcluded)
- [KQ_Id](#kq_id)
- [KQ_PromotionId](#kq_promotionid)
- [MarketSegmentId](#marketsegmentid)
- [PromotionId](#promotionid)
- [TruncatedMarketSegmentId](#truncatedmarketsegmentid)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PromotionMarketSegment record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsExcluded

- **Field API Name:** `IsExcluded__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the market segment is excluded from the promotion (true) or included (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### MarketSegmentId

- **Field API Name:** `ssot__MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** A dynamically derived group of entities who share one or more common characteristics, grouped together for marketing purposes.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the promotion that you want to associate with your promotion segment.

### TruncatedMarketSegmentId

- **Field API Name:** `TruncatedMarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** The 15-character truncated form of the market segment identifier, derived from MarketSegmentId.
