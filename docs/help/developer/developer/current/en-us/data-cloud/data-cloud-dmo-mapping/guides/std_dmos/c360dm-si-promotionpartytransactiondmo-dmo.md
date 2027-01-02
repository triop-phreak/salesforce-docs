---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40008ed50a402550504bb7cca910fc9adc0eec892bbf3f39ac35c2004a6e7cee
title: Promotion Party Transaction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionpartytransactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionpartytransactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf6b3310f76e21543419f291772c6ca3fb0b5a8e7c26f1574957151113f52234
products:
  - Data 360
---
# Promotion Party Transaction DMO

## Object Properties

**Object API Name:** `ssot__PromotionPartyTransaction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyTransactionJournalId** has a FOREIGNKEY relationship with the [Loyalty Transaction Journal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytransactionjournaldmo-dmo.md) `Id` field.
- **RelatedPartyId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **RelatedPartyId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **RelatedPartyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CouponId** has a FOREIGNKEY relationship with the [Coupon DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondmo-dmo.md) `Id` field.
- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponId](#couponid)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiscountAmount](#discountamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CouponId](#kq_couponid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyTransactionJournalId](#kq_loyaltytransactionjournalid)
- [KQ_OfferId](#kq_offerid)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_RelatedPartyId](#kq_relatedpartyid)
- [LoyaltyTransactionJournalId](#loyaltytransactionjournalid)
- [OfferId](#offerid)
- [PromotionId](#promotionid)
- [RelatedPartyId](#relatedpartyid)
- [RelatedPartyObject](#relatedpartyobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponId

- **Field API Name:** `ssot__CouponId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiscountAmount

- **Field API Name:** `ssot__DiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** The monetary final discount that's provided to the customer for the transaction journal.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PromotionPartyTransaction record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CouponId

- **Field API Name:** `KQ_CouponId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CouponId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyTransactionJournalId

- **Field API Name:** `KQ_LoyaltyTransactionJournalId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTransactionJournalId

### KQ_OfferId

- **Field API Name:** `KQ_OfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_RelatedPartyId

- **Field API Name:** `KQ_RelatedPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedPartyId

### LoyaltyTransactionJournalId

- **Field API Name:** `ssot__LoyaltyTransactionJournalId__c`
- **Data Type:** TEXT
- **Description:** The associated Transaction journal record to which the promotion has applied and has resulted the into discount.

### OfferId

- **Field API Name:** `ssot__OfferId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The promotion associated with the party.

### RelatedPartyId

- **Field API Name:** `ssot__RelatedPartyId__c`
- **Data Type:** TEXT
- **Description:** The customer/party associated with the Promotion Usage.

### RelatedPartyObject

- **Field API Name:** `ssot__RelatedPartyObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object which party record belongs to.
