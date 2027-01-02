---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 944bd8e03196c08e745d9088a6cc0f9b4335e3702096f81d46cb043fad8120fb
title: Offer Market Segment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-offermarketsegmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offermarketsegmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abe81606451f95ba771ded9ed2e624570fd9da7d9bc6f12d5fea3c9d38a3c7e7
products:
  - Data 360
---
# Offer Market Segment DMO

Represents the association between an offer and a market segment, indicating whether the segment is included in or excluded from the offer.

## Object Properties

**Object API Name:** `ssot__OfferMarketSegment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsExcluded](#isexcluded)
- [KQ_Id](#kq_id)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [KQ_OfferId](#kq_offerid)
- [LastModifiedDate](#lastmodifieddate)
- [MarketSegmentId](#marketsegmentid)
- [Name](#name)
- [OfferId](#offerid)
- [SystemModstamp](#systemmodstamp)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** The external source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OfferMarketSegment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsExcluded

- **Field API Name:** `IsExcluded__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the market segment is excluded from the offer (true) or included (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MarketSegmentId

- **Field API Name:** `KQ_MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketSegmentId

### KQ_OfferId

- **Field API Name:** `KQ_OfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### MarketSegmentId

- **Field API Name:** `ssot__MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Data Cloud segment associated with the offer.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the offer market segment record.

### OfferId

- **Field API Name:** `ssot__OfferId__c`
- **Data Type:** TEXT
- **Description:** The ID of the offer associated with market segment.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified by a user or by an automated process.
