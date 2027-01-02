---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 197ea91551f1ded62b51f58eb80480b5cd82aff0c64ef10a1e47a78c7e624b42
title: Promotion Stage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionstagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionstagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83655a5e66df7ce2ff9d22a762fdb9a8045235e5c5bf35400d4f18c4ad67c844
products:
  - Data 360
---
# Promotion Stage DMO

## Object Properties

**Object API Name:** `ssot__PromotionStage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferrerJournalSubTypeId** has a FOREIGNKEY relationship with the [Loyalty Journal Subtype DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournalsubtypedmo-dmo.md) `Id` field.
- **ReferredPartyJournalSubTypeId** has a FOREIGNKEY relationship with the [Loyalty Journal Subtype DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournalsubtypedmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_ReferredPartyJournalSubTypeId](#kq_referredpartyjournalsubtypeid)
- [KQ_ReferrerJournalSubTypeId](#kq_referrerjournalsubtypeid)
- [Name](#name)
- [PromotionId](#promotionid)
- [PromotionStageType](#promotionstagetype)
- [ReferredPartyJournalSubTypeId](#referredpartyjournalsubtypeid)
- [ReferrerJournalSubTypeId](#referrerjournalsubtypeid)
- [SequenceNumber](#sequencenumber)
- [StageConfigurationText](#stageconfigurationtext)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the promotion stage. For example, Promotion Launch, Customer Joins Promotion, Customer Referes Friend, Friend Signs Up.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PromotionStage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_ReferredPartyJournalSubTypeId

- **Field API Name:** `KQ_ReferredPartyJournalSubTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferredPartyJournalSubTypeId

### KQ_ReferrerJournalSubTypeId

- **Field API Name:** `KQ_ReferrerJournalSubTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferrerJournalSubTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the promotion stage.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The promotion associated with the stage.

### PromotionStageType

- **Field API Name:** `ssot__PromotionStageType__c`
- **Data Type:** TEXT
- **Description:** The type of stage. For example, Promotion Launch, Customer Joins Promotion, Customer Referes Friend, Friend Signs Up.

### ReferredPartyJournalSubTypeId

- **Field API Name:** `ssot__ReferredPartyJournalSubTypeId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. PromotionStages is the relationship name and Loyalty Journal Subtype is the referenced object. Maximum size is 15 characters.

### ReferrerJournalSubTypeId

- **Field API Name:** `ssot__ReferrerJournalSubTypeId__c`
- **Data Type:** TEXT
- **Description:** Journal SubTypes is used to represent the type of referral activity for which the transaction journal was created.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sequence number of the stage in a referral program.

### StageConfigurationText

- **Field API Name:** `ssot__StageConfigurationText__c`
- **Data Type:** TEXT
- **Description:** The configuration of the stage.
