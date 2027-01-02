---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6800f84130c6e39f662806df6f473409ce4a1a391416dc2cde68426d70c84285
title: Loyalty Ledger Traceability DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyledgertraceabilitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyledgertraceabilitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8493f2c5f0f717ae35634df900bd4831bc0844291441a1fad1027106f056f458
products:
  - Data 360
---
# Loyalty Ledger Traceability DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyLedgerTraceability__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DebitLoyaltyLedgerId** has a FOREIGNKEY relationship with the [Loyalty Ledger DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyledgerdmo-dmo.md) `Id` field.
- **CreditLoyaltyLedgerId** has a FOREIGNKEY relationship with the [Loyalty Ledger DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyledgerdmo-dmo.md) `Id` field.


## Fields

- [ActionType](#actiontype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CreditLoyaltyLedgerId](#creditloyaltyledgerid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DebitLoyaltyLedgerId](#debitloyaltyledgerid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreditLoyaltyLedgerId](#kq_creditloyaltyledgerid)
- [KQ_DebitLoyaltyLedgerId](#kq_debitloyaltyledgerid)
- [KQ_Id](#kq_id)
- [PointsNumber](#pointsnumber)

### ActionType

- **Field API Name:** `ssot__ActionType__c`
- **Data Type:** TEXT
- **Description:** The action that creates an entry in the ledger.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### CreditLoyaltyLedgerId

- **Field API Name:** `ssot__CreditLoyaltyLedgerId__c`
- **Data Type:** TEXT
- **Description:** The credit type loyalty ledger associated with the loyalty ledger tracker. Points are consumed from the credit type ledger for the loyalty program member's debit type ledger.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DebitLoyaltyLedgerId

- **Field API Name:** `ssot__DebitLoyaltyLedgerId__c`
- **Data Type:** TEXT
- **Description:** The debit ledger associated with the loyalty ledger tracker. Points are consumed by the debit ledger from the loyalty program member's point balance.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyLedgerTraceability record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreditLoyaltyLedgerId

- **Field API Name:** `KQ_CreditLoyaltyLedgerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreditLoyaltyLedgerId

### KQ_DebitLoyaltyLedgerId

- **Field API Name:** `KQ_DebitLoyaltyLedgerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DebitLoyaltyLedgerId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PointsNumber

- **Field API Name:** `ssot__PointsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of points used from the credit ledger by the debit ledger.
