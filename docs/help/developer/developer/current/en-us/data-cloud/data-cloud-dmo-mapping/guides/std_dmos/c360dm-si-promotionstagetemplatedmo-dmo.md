---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6419a4ea63452440acbf9b6dd5f083b2715973d8f8d897cd785efdd09cdd06e
title: Promotion Stage Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionstagetemplatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionstagetemplatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b662883bf9967d741bb6b95ee72526e0688ebc415e46e9d15e51fbed287d7d7
products:
  - Data 360
---
# Promotion Stage Template DMO

## Object Properties

**Object API Name:** `ssot__PromotionStageTemplate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionTemplate** has a FOREIGNKEY relationship with the [Promotion Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiontemplatedmo-dmo.md) `Id` field.
- **ReferredPartyJournalSubtype** has a FOREIGNKEY relationship with the [Loyalty Journal Subtype DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournalsubtypedmo-dmo.md) `Id` field.
- **ReferrerJournalSubType** has a FOREIGNKEY relationship with the [Loyalty Journal Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournaltypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperName](#developername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PromotionTemplate](#kq_promotiontemplate)
- [KQ_ReferredPartyJournalSubtype](#kq_referredpartyjournalsubtype)
- [KQ_ReferrerJournalSubType](#kq_referrerjournalsubtype)
- [Name](#name)
- [PromotionTemplate](#promotiontemplate)
- [ReferredPartyJournalSubtype](#referredpartyjournalsubtype)
- [ReferrerJournalSubType](#referrerjournalsubtype)
- [RewardRecipientType](#rewardrecipienttype)
- [SequenceNumber](#sequencenumber)
- [Type](#type)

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
- **Description:** The description of the promotion stage template.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** The API name of the promotion stage template.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PromotionStageTemplate record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PromotionTemplate

- **Field API Name:** `KQ_PromotionTemplate__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionTemplate

### KQ_ReferredPartyJournalSubtype

- **Field API Name:** `KQ_ReferredPartyJournalSubtype__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferredPartyJournalSubtype

### KQ_ReferrerJournalSubType

- **Field API Name:** `KQ_ReferrerJournalSubType__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferrerJournalSubType

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the promotion stage template.

### PromotionTemplate

- **Field API Name:** `ssot__PromotionTemplate__c`
- **Data Type:** TEXT
- **Description:** The promotion template associated with the promotion stage template.

### ReferredPartyJournalSubtype

- **Field API Name:** `ssot__ReferredPartyJournalSubtype__c`
- **Data Type:** TEXT
- **Description:** Addtional Journal Subtype.

### ReferrerJournalSubType

- **Field API Name:** `ssot__ReferrerJournalSubType__c`
- **Data Type:** TEXT
- **Description:** Journal SubTypes is used to represent the type of referral activity for which the transaction journal was created.

### RewardRecipientType

- **Field API Name:** `ssot__RewardRecipientType__c`
- **Data Type:** TEXT
- **Description:** The audience of the promotion stage's reward.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sequence number of the promotion stage template in the referral promotion.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of stage.
