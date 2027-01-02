---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2dcbccd5c6a7d8b72f9ac2696fa2e7175dfca07a3b4b1814cbc3b72156a893d
title: Promotion Loyalty Partner Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionloyaltypartnerproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionloyaltypartnerproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c17de956fadd6c4a3b70793b525bed12780438e1ce63dcca667bdf2ca5fe79cd
products:
  - Data 360
---
# Promotion Loyalty Partner Product DMO

The association of a Promotion with a Product which a Partner is co-marketing to members of the Loyalty Program

## Object Properties

**Object API Name:** `ssot__PromotionLoyaltyPartnerProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyPartnerProductId** has a FOREIGNKEY relationship with the [Loyalty Partner Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltypartnerproductdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **LoyaltyPartnerProductId** has a FOREIGNKEY relationship with the [Loyalty Program Partner DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.md) `Id` field.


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
- [KQ_LoyaltyPartnerProductId](#kq_loyaltypartnerproductid)
- [KQ_PromotionId](#kq_promotionid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyPartnerProductId](#loyaltypartnerproductid)
- [Name](#name)
- [PromotionId](#promotionid)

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
- **Description:** Required. A unique, system-generated identifier for this PromotionLoyaltyPartnerProduct record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyPartnerProductId

- **Field API Name:** `KQ_LoyaltyPartnerProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyPartnerProductId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyPartnerProductId

- **Field API Name:** `ssot__LoyaltyPartnerProductId__c`
- **Data Type:** TEXT
- **Description:** The loyalty partner product associated with the promotion loyalty partner product.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Promotion Loyalty Partner Product.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The promotion associated with the promotion loyalty partner product.
