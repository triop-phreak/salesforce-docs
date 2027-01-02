---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b0ba442b391369ad7a09c60d8c939289276119c9a5c32455f311190b932bf2b
title: Insurance Policy Transaction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-insurancepolicytransactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicytransactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16df89f68da7e0944d9e81d2795668f302bd25d90be2b17b87816c49ad659ef7
products:
  - Data 360
---
# Insurance Policy Transaction DMO

## Object Properties

**Object API Name:** `ssot__InsurancePolicyTransaction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InsurancePolicyId](#insurancepolicyid)
- [InsurancePolicyTransactionStatus](#insurancepolicytransactionstatus)
- [InsurancePolicyTransactionType](#insurancepolicytransactiontype)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [TotalTransactionAmount](#totaltransactionamount)
- [TransactionAmount](#transactionamount)
- [TransactionEffectiveDateTime](#transactioneffectivedatetime)
- [TransactionFeeAmount](#transactionfeeamount)
- [TransactionPostedDateTime](#transactionposteddatetime)
- [TransactionTaxAmount](#transactiontaxamount)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InsurancePolicyTransaction record. Maximum size is 15 characters.

### InsurancePolicyId

- **Field API Name:** `ssot__InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Insurance Policy.

### InsurancePolicyTransactionStatus

- **Field API Name:** `ssot__InsurancePolicyTransactionStatus__c`
- **Data Type:** TEXT
- **Description:** The transaction status. For example, Approved, Pending, Reversed.

### InsurancePolicyTransactionType

- **Field API Name:** `ssot__InsurancePolicyTransactionType__c`
- **Data Type:** TEXT
- **Description:** The transaction type. For example, Cancellation, Credit, Deposit, Endorsement, Loan, Premium Payment, Renewal, Surcharge, Surrender, Withdrawal.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Insurance Policy Transaction.

### TotalTransactionAmount

- **Field API Name:** `ssot__TotalTransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of transaction, including transaction fee and tax.This is a calculated field.

### TransactionAmount

- **Field API Name:** `ssot__TransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The transaction amount for the insurance policy transaction.

### TransactionEffectiveDateTime

- **Field API Name:** `ssot__TransactionEffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date of the transaction.

### TransactionFeeAmount

- **Field API Name:** `ssot__TransactionFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The prorated fee for the transaction.

### TransactionPostedDateTime

- **Field API Name:** `ssot__TransactionPostedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the amount was charged to the customer.

### TransactionTaxAmount

- **Field API Name:** `ssot__TransactionTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The prorated tax on the transaction amount.
