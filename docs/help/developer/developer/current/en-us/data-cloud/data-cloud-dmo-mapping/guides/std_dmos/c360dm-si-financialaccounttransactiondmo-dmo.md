---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06933b075c7521fd92d1c488da9c1e867efc9a39cb9e9ef2f65fb4dd5e4a220f
title: Financial Account Transaction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialaccounttransactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccounttransactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e01b8554ef2901f8814a07ad354e9faa044af374e20364c1d0708cc28d6dace8
products:
  - Data 360
---
# Financial Account Transaction DMO

## Object Properties

**Object API Name:** `ssot__FinancialAccountTransaction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountID** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [AccruedInterestAmount](#accruedinterestamount)
- [AcquiringBankName](#acquiringbankname)
- [AuthorizationRecordText](#authorizationrecordtext)
- [CardSchemeName](#cardschemename)
- [CashFlowType](#cashflowtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [City](#city)
- [Country](#country)
- [CountryRegion](#countryregion)
- [CreatedDate](#createddate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FeeAmount](#feeamount)
- [FinanceCategoryDescription](#financecategorydescription)
- [FinancialAccountID](#financialaccountid)
- [FinancialAccountTransactionStatus](#financialaccounttransactionstatus)
- [FinancialAccountTransactionType](#financialaccounttransactiontype)
- [FinancialTransactionCategory](#financialtransactioncategory)
- [ForexConversionChargeAmount](#forexconversionchargeamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsBillPay](#isbillpay)
- [IsDeleted](#isdeleted)
- [IsDirectDeposit](#isdirectdeposit)
- [IsExpense](#isexpense)
- [IsFee](#isfee)
- [IsIncome](#isincome)
- [IsOverdraftFee](#isoverdraftfee)
- [IsPayrollAdvance](#ispayrolladvance)
- [IsSubscription](#issubscription)
- [IssuingBankName](#issuingbankname)
- [KQ_FinancialAccountID](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [Latitude](#latitude)
- [Longitude](#longitude)
- [MechantLocationIdentifier](#mechantlocationidentifier)
- [MemoText](#memotext)
- [MerchantAddressStreet](#merchantaddressstreet)
- [MerchantCategoryCode](#merchantcategorycode)
- [MerchantLogoUrl](#merchantlogourl)
- [MerchantName](#merchantname)
- [MerchantWebsite](#merchantwebsite)
- [Name](#name)
- [OwnerId](#ownerid)
- [PostalCode](#postalcode)
- [RunningBalanceAmount](#runningbalanceamount)
- [SecretKeyIdentifier](#secretkeyidentifier)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceTransactionIdentifier](#sourcetransactionidentifier)
- [SourceTransactionTypeCode](#sourcetransactiontypecode)
- [StoreNumber](#storenumber)
- [TargetAccountIdentifier](#targetaccountidentifier)
- [TransactionAmount](#transactionamount)
- [TransactionDate](#transactiondate)
- [TransactionFrequency](#transactionfrequency)
- [TransactionLocationName](#transactionlocationname)
- [TransactionPostedDate](#transactionposteddate)
- [TransactionQuantityCt](#transactionquantityct)
- [TransactionSubType](#transactionsubtype)
- [UnitPriceAmount](#unitpriceamount)

### AccruedInterestAmount

- **Field API Name:** `AccruedInterestAmount__c`
- **Data Type:** DOUBLE
- **Description:** The accrued interest amount bought or sold as part of a bond transaction.

### AcquiringBankName

- **Field API Name:** `ssot__AcquiringBankName__c`
- **Data Type:** TEXT
- **Description:** Name of merchant acquirer.

### AuthorizationRecordText

- **Field API Name:** `ssot__AuthorizationRecordText__c`
- **Data Type:** TEXT
- **Description:** authorization code for transaction (if credit or debit).

### CardSchemeName

- **Field API Name:** `ssot__CardSchemeName__c`
- **Data Type:** TEXT
- **Description:** The name of the card scheme for the financial account transaction. Maximum size is 255 characters.

### CashFlowType

- **Field API Name:** `ssot__CashFlowType__c`
- **Data Type:** TEXT
- **Description:** Direction of the transaction from the perspective of the account holder: inflow, outflow.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### City

- **Field API Name:** `ssot__City__c`
- **Data Type:** TEXT
- **Description:** City where merchant is located.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** Country where merchant is located.

### CountryRegion

- **Field API Name:** `ssot__CountryRegion__c`
- **Data Type:** TEXT
- **Description:** The state or county where the merchant is located.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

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
- **Description:** Description of the Financial Account Transaction.

### FeeAmount

- **Field API Name:** `FeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The transaction fee or commission amount charged.

### FinanceCategoryDescription

- **Field API Name:** `ssot__FinanceCategoryDescription__c`
- **Data Type:** TEXT
- **Description:** Information describing the intent of the transaction (bill pay, fee,) Some providers use this in place of the booleans above. Most relevant for personal finance use cases, but not limited to such use cases.

### FinancialAccountID

- **Field API Name:** `ssot__FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Financial Account.

### FinancialAccountTransactionStatus

- **Field API Name:** `ssot__FinancialAccountTransactionStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the Transaction. For example, Pending Posted.

### FinancialAccountTransactionType

- **Field API Name:** `ssot__FinancialAccountTransactionType__c`
- **Data Type:** TEXT
- **Description:** Type of Transaction. For example, Credit, Debit.

### FinancialTransactionCategory

- **Field API Name:** `ssot__FinancialTransactionCategory__c`
- **Data Type:** TEXT
- **Description:** Name of the category or sub category For example, Electronics, Grocery, Bill.

### ForexConversionChargeAmount

- **Field API Name:** `ssot__ForexConversionChargeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount of charge within the transaction relating to Forex conversion.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialAccountTransaction record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsBillPay

- **Field API Name:** `ssot__IsBillPay__c`
- **Data Type:** TEXT
- **Description:** Whether the transaction represents a bill pay (true) or not (false).

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is deleted (true) or not (false).

### IsDirectDeposit

- **Field API Name:** `ssot__IsDirectDeposit__c`
- **Data Type:** TEXT
- **Description:** Whether the transaction represents a direct deposit (true) or not (false).

### IsExpense

- **Field API Name:** `ssot__IsExpense__c`
- **Data Type:** TEXT
- **Description:** Whether the transaction represents an expense (true) or not (false).

### IsFee

- **Field API Name:** `ssot__IsFee__c`
- **Data Type:** TEXT
- **Description:** Whether the transaction represents a fee (true) or not (false).

### IsIncome

- **Field API Name:** `ssot__IsIncome__c`
- **Data Type:** TEXT
- **Description:** When the Software Application or Web Page that generated the Engagement was accessed via a link or deep link this stores  the URL that was used (personalized).

### IsOverdraftFee

- **Field API Name:** `ssot__IsOverdraftFee__c`
- **Data Type:** TEXT
- **Description:** Whether the transaction represents an overdraft fee (true) or not (false).

### IsPayrollAdvance

- **Field API Name:** `ssot__IsPayrollAdvance__c`
- **Data Type:** TEXT
- **Description:** Whether the transaction is a payroll advance (true) or not (false).

### IsSubscription

- **Field API Name:** `ssot__IsSubscription__c`
- **Data Type:** TEXT
- **Description:** Whether the transaction is a subscription (true) or not (false).

### IssuingBankName

- **Field API Name:** `ssot__IssuingBankName__c`
- **Data Type:** TEXT
- **Description:** Issuing bank of credit/debit card.

### KQ_FinancialAccountID

- **Field API Name:** `KQ_FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountID

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** DOUBLE
- **Description:** Latitude of the merchant location, number is a signed decimal. For example, Rio de Janeiro is -22.9027800.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** DOUBLE
- **Description:** The longitude of the merchant location.

### MechantLocationIdentifier

- **Field API Name:** `ssot__MechantLocationIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the merchant location, defined by MX.

### MemoText

- **Field API Name:** `ssot__MemoText__c`
- **Data Type:** TEXT
- **Description:** Contains additional descriptive information about the transaction.

### MerchantAddressStreet

- **Field API Name:** `ssot__MerchantAddressStreet__c`
- **Data Type:** TEXT
- **Description:** Street address where the merchant is located.

### MerchantCategoryCode

- **Field API Name:** `ssot__MerchantCategoryCode__c`
- **Data Type:** TEXT
- **Description:** Identifier of the type of business undertaken by a merchant. For example, retail, construction, hardware, beauty.

### MerchantLogoUrl

- **Field API Name:** `ssot__MerchantLogoUrl__c`
- **Data Type:** TEXT
- **Description:** The URL of a logo associated with the counterparty, if available. The logo is formatted as a 100x100 pixel PNG file.

### MerchantName

- **Field API Name:** `ssot__MerchantName__c`
- **Data Type:** TEXT
- **Description:** Reference of the merchant accepting payment of debit/credit card.

### MerchantWebsite

- **Field API Name:** `ssot__MerchantWebsite__c`
- **Data Type:** TEXT
- **Description:** Merchant website.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Financial Account Transaction.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** Reference to the owner of the record.

### PostalCode

- **Field API Name:** `ssot__PostalCode__c`
- **Data Type:** TEXT
- **Description:** The postal code where the merchant is located.

### RunningBalanceAmount

- **Field API Name:** `ssot__RunningBalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Running balance for the transaction.

### SecretKeyIdentifier

- **Field API Name:** `ssot__SecretKeyIdentifier__c`
- **Data Type:** TEXT
- **Description:** Placeholder for API secret if transactions pulled in from open banking for example.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** Record ID from an external data source.

### SourceTransactionIdentifier

- **Field API Name:** `ssot__SourceTransactionIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID that uniquely identifies the transaction in an external data source.

### SourceTransactionTypeCode

- **Field API Name:** `ssot__SourceTransactionTypeCode__c`
- **Data Type:** TEXT
- **Description:** Source transaction type from an external data source.

### StoreNumber

- **Field API Name:** `ssot__StoreNumber__c`
- **Data Type:** TEXT
- **Description:** The merchant defined store number where the transaction occurred.

### TargetAccountIdentifier

- **Field API Name:** `ssot__TargetAccountIdentifier__c`
- **Data Type:** TEXT
- **Description:** Account a payment is going to. For example, to indicate a transfer between accounts.

### TransactionAmount

- **Field API Name:** `ssot__TransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. The transaction amount for the financial account transaction.

### TransactionDate

- **Field API Name:** `ssot__TransactionDate__c`
- **Data Type:** DATETIME
- **Description:** Date of Transaction.

### TransactionFrequency

- **Field API Name:** `ssot__TransactionFrequency__c`
- **Data Type:** TEXT
- **Description:** Biweekly, monthly, annually,

### TransactionLocationName

- **Field API Name:** `ssot__TransactionLocationName__c`
- **Data Type:** TEXT
- **Description:** Location of the transaction.

### TransactionPostedDate

- **Field API Name:** `ssot__TransactionPostedDate__c`
- **Data Type:** DATETIME
- **Description:** Date the transaction posted to the account.

### TransactionQuantityCt

- **Field API Name:** `TransactionQuantityCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of shares or units involved in the transaction.

### TransactionSubType

- **Field API Name:** `ssot__TransactionSubType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the transaction sub type.

### UnitPriceAmount

- **Field API Name:** `UnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The per-unit price amount at which the transaction was executed.
