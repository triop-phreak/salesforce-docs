---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe8efd34e565ad638e0bc47b0491417a2c2242ce72a3a77b36f12dd5696dfe1c
title: Loyalty Program Partner Ledger DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrampartnerledgerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerledgerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b520300a7cb59c7eb07043bbdaff452b03c2ec8462fb2e0df035220eefd6cdd0
products:
  - Data 360
---
# Loyalty Program Partner Ledger DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramPartnerLedger__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyLedgerId** has a FOREIGNKEY relationship with the [Loyalty Ledger DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyledgerdmo-dmo.md) `Id` field.
- **LoyaltyProgramPartnerId** has a FOREIGNKEY relationship with the [Loyalty Program Partner DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.md) `Id` field.
- **LoyaltyProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **TransactionJournalId** has a FOREIGNKEY relationship with the [Loyalty Transaction Journal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytransactionjournaldmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [ActivityDateTime](#activitydatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyLedgerId](#kq_loyaltyledgerid)
- [KQ_LoyaltyProgramMemberId](#kq_loyaltyprogrammemberid)
- [KQ_LoyaltyProgramPartnerId](#kq_loyaltyprogrampartnerid)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_TransactionJournalId](#kq_transactionjournalid)
- [LedgerType](#ledgertype)
- [LoyaltyLedgerId](#loyaltyledgerid)
- [LoyaltyProgramMemberId](#loyaltyprogrammemberid)
- [LoyaltyProgramPartnerId](#loyaltyprogrampartnerid)
- [Name](#name)
- [PointsNumber](#pointsnumber)
- [PromotionId](#promotionid)
- [TransactionJournalId](#transactionjournalid)

### ActivityDateTime

- **Field API Name:** `ssot__ActivityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the loyalty program member transacts with the loyalty program partner.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramPartnerLedger record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyLedgerId

- **Field API Name:** `KQ_LoyaltyLedgerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyLedgerId

### KQ_LoyaltyProgramMemberId

- **Field API Name:** `KQ_LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramMemberId

### KQ_LoyaltyProgramPartnerId

- **Field API Name:** `KQ_LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramPartnerId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_TransactionJournalId

- **Field API Name:** `KQ_TransactionJournalId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TransactionJournalId

### LedgerType

- **Field API Name:** `ssot__LedgerType__c`
- **Data Type:** TEXT
- **Description:** The type of the loyalty program partner ledger.

### LoyaltyLedgerId

- **Field API Name:** `ssot__LoyaltyLedgerId__c`
- **Data Type:** TEXT
- **Description:** The type of the loyalty program partner ledger.

### LoyaltyProgramMemberId

- **Field API Name:** `ssot__LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program member that's related to the loyalty program partner ledger.

### LoyaltyProgramPartnerId

- **Field API Name:** `ssot__LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program partner that's related to the loyalty program partner ledger.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Loyalty Program Partner Ledger Record.

### PointsNumber

- **Field API Name:** `ssot__PointsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of points credited to or debited from the loyalty program partner's points balance.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The promotion that's related to the loyalty program partner ledger.

### TransactionJournalId

- **Field API Name:** `ssot__TransactionJournalId__c`
- **Data Type:** TEXT
- **Description:** The transaction journal that's related to the loyalty program partner ledger.
