---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0fe61e7eff11a7c8ba1ab664f9bb7e28ee277000a776264a193dbd63542adcf
title: Offer Marketing Email List DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-offermarketingemaillistdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offermarketingemaillistdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3acb704a83ea9f4b0144e2b1a4e7c5f584ecdd9183e6e16f8f3a4f49858b2528
products:
  - Data 360
---
# Offer Marketing Email List DMO

## Object Properties

**Object API Name:** `ssot__OfferMarketingEmailList__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.
- **MarketingEmailListId** has a FOREIGNKEY relationship with the [Marketing Email List DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingemaillistdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MarketingEmailListId](#kq_marketingemaillistid)
- [KQ_OfferId](#kq_offerid)
- [LastModifiedDate](#lastmodifieddate)
- [MarketingEmailListId](#marketingemaillistid)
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
- **Description:** Required. A unique, system-generated identifier for this OfferMarketingEmailList record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MarketingEmailListId

- **Field API Name:** `KQ_MarketingEmailListId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketingEmailListId

### KQ_OfferId

- **Field API Name:** `KQ_OfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### MarketingEmailListId

- **Field API Name:** `ssot__MarketingEmailListId__c`
- **Data Type:** TEXT
- **Description:** The ID of the list email associated with the offer.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the offer list email record.

### OfferId

- **Field API Name:** `ssot__OfferId__c`
- **Data Type:** TEXT
- **Description:** The ID of the offer for which a list email is sent.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified by a user or by an automated process.
