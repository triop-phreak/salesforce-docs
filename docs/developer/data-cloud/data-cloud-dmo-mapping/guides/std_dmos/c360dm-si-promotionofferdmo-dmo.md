---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4279b76a02eeb040265282be43164a0704eda2b1753915c8158818540937da7c
title: Promotion Offer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionofferdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionofferdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 021f302a29ac1a213cbee71998dbf331f77a533d36fa5d6d9f192dfc0a7cf214
products:
  - Data 360
---
# Promotion Offer DMO

## Object Properties

**Object API Name:** `ssot__PromotionOffer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessUnitId](#businessunitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimMethodTxt](#claimmethodtxt)
- [CompensationModelTxt](#compensationmodeltxt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InStoreDisplayEndDate](#instoredisplayenddate)
- [InStoreDisplayStartDate](#instoredisplaystartdate)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OfferType](#offertype)
- [OwnerId](#ownerid)
- [PromotionId](#promotionid)
- [ShipmentEndDate](#shipmentenddate)
- [ShipmentStartDate](#shipmentstartdate)

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The logical Internal Organization to which promotion offer record belongs.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimMethodTxt

- **Field API Name:** `ClaimMethodTxt__c`
- **Data Type:** TEXT
- **Description:** Specifies the method that the retailer will use for compensation of this promotion offer. Example: Deduction, Check Request, On Invoice, etc.

### CompensationModelTxt

- **Field API Name:** `CompensationModelTxt__c`
- **Data Type:** TEXT
- **Description:** Specifies how the costs for this offer are generated. Examples: Lump Sum, Per Case, Percent of Price.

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
- **Description:** Represent the description of the promotion offer.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date till which the promotion offer is active.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date from which the promotion offer is active.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PromotionOffer record. Maximum size is 15 characters.

### InStoreDisplayEndDate

- **Field API Name:** `ssot__InStoreDisplayEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date on which a promotional campaign or marketing materials are physically removed or discontinued within a retail store for customers.

### InStoreDisplayStartDate

- **Field API Name:** `ssot__InStoreDisplayStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date on which a promotional campaign or marketing materials are physically placed or displayed within a retail store for customers to see.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is deleted.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Promotion Offer record.

### OfferType

- **Field API Name:** `ssot__OfferType__c`
- **Data Type:** TEXT
- **Description:** Represent the type of the offer given as part of promotion.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The user who owns this record.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** Represent the Promotion Id for which offer is associated with.

### ShipmentEndDate

- **Field API Name:** `ssot__ShipmentEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of shipment/delivery of products under promotion.

### ShipmentStartDate

- **Field API Name:** `ssot__ShipmentStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of shipment/delivery of products under promotion.
