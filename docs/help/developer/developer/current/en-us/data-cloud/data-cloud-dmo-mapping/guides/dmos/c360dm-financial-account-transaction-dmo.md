---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e62179de4e5fab66c032ff8b2ab43a82f32835f7d7c61bd5cf25f8f3bcfc809d
title: Financial Account Transaction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-account-transaction-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-account-transaction-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 577cb712db89d82c5e7c7fb6237de92ec4469204b755f3a284c12934403d1030
products:
  - Data 360
---
# Financial Account Transaction DMO

The Financial Account Transaction DMO represents the transactions related to a financial account, such as credit or debit.

## API Name

`ssot__FinancialAccountTransaction__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Account Transaction ID (`ssot_Id_c`).

## Relationships

| DMO Label                     | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ----------------------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Financial Account Transaction | Financial Account ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |

## Fields

| Label                                | API Name                                   | Description                                                                                     | Data Type | Data Bundle or Origin    |
| ------------------------------------ | ------------------------------------------ | ----------------------------------------------------------------------------------------------- | --------- | ------------------------ |
| Acquiring Bank Name                  | `ssot__AcquiringBankName__c`               | The acquiring bank name.                                                                        | Text      | Financial Services Cloud |
| Authorization Record Text            | `ssot__AuthorizationRecordText__c`         | The transaction authorization code (if credit or debit).                                        | Text      | Financial Services Cloud |
| Card Scheme Name                     | `ssot__CardSchemeName__c`                  | The card name.                                                                                  | Text      | Financial Services Cloud |
| Cash Flow Type                       | `ssot__CashFlowType__c`                    | The direction of the transaction from the perspective of the account holder: inflow or outflow. | Text      | Financial Services Cloud |
| Currency                             | `ssot__Currency__c`                        | The associated currency.                                                                        | Text      | Financial Services Cloud |
| Description                          | `ssot__Description__c`                     | The financial account transaction description.                                                  | Text      | Financial Services Cloud |
| Financial Account ID                 | `ssot__FinancialAccountID__c`              | The associated financial account.                                                               | Text      | Financial Services Cloud |
| FinancialAccountTransactionType\_\_c | `ssot__FinancialAccountTransactionType__c` | The transaction type.                                                                           | Text      | Financial Services Cloud |
| ForexConversionChargeAmount\_\_c     | `ssot__ForexConversionChargeAmount__c`     | The amount of charge within the transaction relating to Forex conversion.                       | Number    | Financial Services Cloud |
| Financial Transaction ID             | `ssot__Id__c`                              | The primary key.                                                                                | Text      | Financial Services Cloud |
| Issuing Bank Name                    | `ssot__IssuingBankName__c`                 | The credit or debit card issuing bank name.                                                     | Text      | Financial Services Cloud |
| Merchant Category Code               | `ssot__MerchantCategoryCode__c`            | The merchant identifier.                                                                        | Text      | Financial Services Cloud |
| Merchant Name                        | `ssot__MerchantName__c`                    | The merchant accepting payment of debit or credit card.                                         | Text      | Financial Services Cloud |
| Name                                 | `ssot__Name__c`                            | The financial account transaction name.                                                         | Text      | Financial Services Cloud |
| Running Balance Amount               | `ssot__RunningBalanceAmount__c`            | The running balance of the transaction.                                                         | Number    | Financial Services Cloud |
| Secret Key Identifier                | `ssot__SecretKeyIdentifier__c`             | The secret identifier if the transaction is from open banking.                                  | Text      | Financial Services Cloud |
| Source System Identifier             | `ssot__SourceSystemIdentifier__c`          | The external data source record ID.                                                             | Text      | Financial Services Cloud |
| Source Transaction Identifier        | `ssot__SourceTransactionIdentifier__c`     | The external data source unique identifier.                                                     | Text      | Financial Services Cloud |
| Source Transaction Type Code         | `ssot__SourceTransactionTypeCode__c`       | The external data source transaction type.                                                      | Text      | Financial Services Cloud |
| Target Account Identifier            | `ssot__TargetAccountIdentifier__c`         | The payment target account unique identifier.                                                   | Text      | Financial Services Cloud |
| Transaction Amount                   | `ssot__TransactionAmount__c`               | The transaction amount.                                                                         | Number    | Financial Services Cloud |
| Transaction Date                     | `ssot__TransactionDate__c`                 | The transaction date.                                                                           | Date Time | Financial Services Cloud |
| Transaction Location Name            | `ssot__TransactionLocationName__c`         | The transaction location name.                                                                  | Text      | Financial Services Cloud |
| Transaction Posted Date              | `ssot__TransactionPostedDate__c`           | The transaction posted date.                                                                    | Date Time | Financial Services Cloud |
