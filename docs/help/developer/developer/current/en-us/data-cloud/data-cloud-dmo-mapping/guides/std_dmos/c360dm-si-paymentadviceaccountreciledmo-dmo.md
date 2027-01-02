---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8809c42f4dde960e057ae1fde4de6d76ecb6b72ab171768b90412715454e99d1
title: Payment Advice Account Recile DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paymentadviceaccountreciledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentadviceaccountreciledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25a615976719fa7d16b4f5da18d2417b21dc4fc3813a2be414254ad9aa5cc3b8
products:
  - Data 360
---
# Payment Advice Account Recile DMO

Represents an account resolution result for a payment advice record, capturing the matched account and resolution metadata used in the payment matching workflow.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PaymentAdviceAccountRecile_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PaymentAdviceId** has a FOREIGNKEY relationship with the [Payment Advice DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentadvicedmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ReviewedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AccountName](#accountname)
- [AccountReviewStatus](#accountreviewstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_PaymentAdviceId](#kq_paymentadviceid)
- [KQ_ReviewedById](#kq_reviewedbyid)
- [MatchScoreNumber](#matchscorenumber)
- [PayerName](#payername)
- [PaymentAdviceId](#paymentadviceid)
- [RejectionReasonText](#rejectionreasontext)
- [ReviewedById](#reviewedbyid)
- [ReviewedDateTime](#revieweddatetime)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the matched account record.

### AccountName

- **Field API Name:** `AccountName__c`
- **Data Type:** TEXT
- **Description:** The account name on the matched account record.

### AccountReviewStatus

- **Field API Name:** `AccountReviewStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the account review, such as Processing, Resolved, ReadyForReview, Rematch, Discarded, or NoCandidates.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier of this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PaymentAdviceId

- **Field API Name:** `KQ_PaymentAdviceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentAdviceId

### KQ_ReviewedById

- **Field API Name:** `KQ_ReviewedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReviewedById

### MatchScoreNumber

- **Field API Name:** `MatchScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** A similarity score between 0 and 1, that indicates how closely the payer name matches the account name of the matched account.

### PayerName

- **Field API Name:** `PayerName__c`
- **Data Type:** TEXT
- **Description:** The name of the payer on the matched account record.

### PaymentAdviceId

- **Field API Name:** `PaymentAdviceId__c`
- **Data Type:** TEXT
- **Description:** The record ID of the payment advice for which the payer account was resolved.

### RejectionReasonText

- **Field API Name:** `RejectionReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for rejecting the account, such as WRONG_ACCOUNT or NO_CANDIDATES.

### ReviewedById

- **Field API Name:** `ReviewedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user that reviewed the payment remittance advice or payment proof.

### ReviewedDateTime

- **Field API Name:** `ReviewedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the user reviewed the remittance advice or payment proof.
