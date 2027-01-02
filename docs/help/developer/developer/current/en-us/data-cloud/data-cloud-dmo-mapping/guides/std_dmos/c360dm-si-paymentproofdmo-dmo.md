---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 830aa66c769438fee186be1a9fc4af58b61ac1c696546b531c89d1a4b4427abd
title: Payment Proof DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paymentproofdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentproofdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f065ad918aec3df01a368cca314785010b3f76682c8f511cd3741ba65ea13436
products:
  - Data 360
---
# Payment Proof DMO

Represents a bank statement entry serving as proof of payment, capturing the transaction details used to match and reconcile payments against payment advice records and open invoices.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PaymentProof_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [BookingDate](#bookingdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [CreditDebitIndicator](#creditdebitindicator)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DocumentDirectoryName](#documentdirectoryname)
- [DocumentPath](#documentpath)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [PayerName](#payername)
- [PaymentAmount](#paymentamount)
- [PaymentDescription](#paymentdescription)
- [ProcessingStatus](#processingstatus)
- [ProofType](#prooftype)
- [SourceDocumentName](#sourcedocumentname)
- [SourceDocumentUrl](#sourcedocumenturl)
- [StatementDate](#statementdate)
- [TransactionDate](#transactiondate)
- [TransactionReferenceNumber](#transactionreferencenumber)
- [ValueDate](#valuedate)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** Resolved account Id in case the account is already resolved.

### BookingDate

- **Field API Name:** `BookingDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the transaction was booked in the bank's system.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

### CreditDebitIndicator

- **Field API Name:** `CreditDebitIndicator__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the transaction is a credit or debit entry on the bank statement.

### CurrencyCode

- **Field API Name:** `CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** The currency code for this record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DocumentDirectoryName

- **Field API Name:** `DocumentDirectoryName__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud directory that stores the payment source document. This value is used to generate a presigned URL for document preview.

### DocumentPath

- **Field API Name:** `DocumentPath__c`
- **Data Type:** TEXT
- **Description:** The path to the payment source document in the Data Cloud directory. This value is used to generate a presigned URL for document preview.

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

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### PayerName

- **Field API Name:** `PayerName__c`
- **Data Type:** TEXT
- **Description:** The name of the payer as stated on the bank statement.

### PaymentAmount

- **Field API Name:** `PaymentAmount__c`
- **Data Type:** CURRENCY
- **Description:** The amount of the payment as stated on the bank statement.

### PaymentDescription

- **Field API Name:** `PaymentDescription__c`
- **Data Type:** TEXT
- **Description:** The description or narrative of the payment transaction from the bank statement.

### ProcessingStatus

- **Field API Name:** `ProcessingStatus__c`
- **Data Type:** TEXT
- **Description:** The processing status of the payment proof record.

### ProofType

- **Field API Name:** `ProofType__c`
- **Data Type:** TEXT
- **Description:** The type of payment proof, such as bank statement or electronic transfer confirmation.

### SourceDocumentName

- **Field API Name:** `SourceDocumentName__c`
- **Data Type:** TEXT
- **Description:** The file name of the bank statement document.

### SourceDocumentUrl

- **Field API Name:** `SourceDocumentUrl__c`
- **Data Type:** URL
- **Description:** The URL of the source bank statement document.

### StatementDate

- **Field API Name:** `StatementDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the bank statement from which this payment proof was extracted.

### TransactionDate

- **Field API Name:** `TransactionDate__c`
- **Data Type:** DATEONLY
- **Description:** The transaction date in the payment proof document, such as a bank statement.

### TransactionReferenceNumber

- **Field API Name:** `TransactionReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** The transaction reference number from the bank statement.

### ValueDate

- **Field API Name:** `ValueDate__c`
- **Data Type:** DATEONLY
- **Description:** The value date of the transaction as stated on the bank statement.
