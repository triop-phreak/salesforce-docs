---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6a3322d1d8531c6a92e2d1f0efd87fb529000b9d15c8aee0265812f39cd2fc5
title: Payment Method DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paymentmethoddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentmethoddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e99fc02767df344652b903c7c2215936b8689e6f4c35879b9c80a1143660c490
products:
  - Data 360
---
# Payment Method DMO

## Object Properties

**Object API Name:** `ssot__PaymentMethod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BankTransferTenderId** has a FOREIGNKEY relationship with the [Bank Transfer Tender DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-banktransfertenderdmo-dmo.md) `Id` field.
- **AlternatePaymentId** has a FOREIGNKEY relationship with the [Alternate Payment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-alternatepaymentdmo-dmo.md) `Id` field.
- **CreditTenderId** has a FOREIGNKEY relationship with the [Credit Tender DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-credittenderdmo-dmo.md) `Id` field.
- **VoucherId** has a FOREIGNKEY relationship with the [Voucher DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdmo-dmo.md) `Id` field.
- **CashTenderId** has a FOREIGNKEY relationship with the [Cash Tender DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cashtenderdmo-dmo.md) `Id` field.
- **DigitalWalletId** has a FOREIGNKEY relationship with the [Digital Wallet DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalwalletdmo-dmo.md) `Id` field.
- **AccountID** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [AccountID](#accountid)
- [AlternatePaymentId](#alternatepaymentid)
- [BankTransferTenderId](#banktransfertenderid)
- [CashTenderId](#cashtenderid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreditTenderId](#credittenderid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalWalletId](#digitalwalletid)
- [FinancialAccountId](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountID](#kq_accountid)
- [KQ_AlternatePaymentId](#kq_alternatepaymentid)
- [KQ_BankTransferTenderId](#kq_banktransfertenderid)
- [KQ_CashTenderId](#kq_cashtenderid)
- [KQ_CreditTenderId](#kq_credittenderid)
- [KQ_DigitalWalletId](#kq_digitalwalletid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [KQ_VoucherId](#kq_voucherid)
- [PartyId](#partyid)
- [PaymentMethodStatus](#paymentmethodstatus)
- [PaymentMethodType](#paymentmethodtype)
- [VoucherId](#voucherid)

### AccountID

- **Field API Name:** `ssot__AccountID__c`
- **Data Type:** TEXT
- **Description:** Required. The account entity linked to this payment method. This field is a relationship field. Maximum size is 36 characters.

### AlternatePaymentId

- **Field API Name:** `ssot__AlternatePaymentId__c`
- **Data Type:** TEXT
- **Description:** Allows joining to the Alternate Payment subtype if Payment Method Type is Alternate Payment.

### BankTransferTenderId

- **Field API Name:** `ssot__BankTransferTenderId__c`
- **Data Type:** TEXT
- **Description:** Allows joining to the Bank Transfer Tender subtype if Payment Method Type is Bank Transfer Tender.

### CashTenderId

- **Field API Name:** `ssot__CashTenderId__c`
- **Data Type:** TEXT
- **Description:** Allows joining to the Cash Tender subtype if Payment Method Type is Cash Tender.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreditTenderId

- **Field API Name:** `ssot__CreditTenderId__c`
- **Data Type:** TEXT
- **Description:** Allows joining to the Credit Tender subtype if Payment Method Type is Credit Tender.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalWalletId

- **Field API Name:** `ssot__DigitalWalletId__c`
- **Data Type:** TEXT
- **Description:** Allows joining to the Digital Wallet subtype if Payment Method Type is Digital Wallet.

### FinancialAccountId

- **Field API Name:** `ssot__FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Financial Account associated with the Payment Method.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PaymentMethod record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountID

- **Field API Name:** `KQ_AccountID__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountID

### KQ_AlternatePaymentId

- **Field API Name:** `KQ_AlternatePaymentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AlternatePaymentId

### KQ_BankTransferTenderId

- **Field API Name:** `KQ_BankTransferTenderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BankTransferTenderId

### KQ_CashTenderId

- **Field API Name:** `KQ_CashTenderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CashTenderId

### KQ_CreditTenderId

- **Field API Name:** `KQ_CreditTenderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreditTenderId

### KQ_DigitalWalletId

- **Field API Name:** `KQ_DigitalWalletId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalWalletId

### KQ_FinancialAccountId

- **Field API Name:** `KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_VoucherId

- **Field API Name:** `KQ_VoucherId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VoucherId

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** The party to which the Payment Method belongs.

### PaymentMethodStatus

- **Field API Name:** `ssot__PaymentMethodStatus__c`
- **Data Type:** TEXT
- **Description:** Required. The state of the payment method. Possible values are: - Active—The Payments platform can use the payment method to make payments. - Canceled—The Payments platform can no longer use the payment method to make payments. - InActive—The Payments platform currently can’t use the payment method to make payments. Admins can change this value to Active when needed.  Maximum size is 36 characters.

### PaymentMethodType

- **Field API Name:** `ssot__PaymentMethodType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment method type.

### VoucherId

- **Field API Name:** `ssot__VoucherId__c`
- **Data Type:** TEXT
- **Description:** Allows joining to the Voucher subtype if Payment Method Type is Voucher.
