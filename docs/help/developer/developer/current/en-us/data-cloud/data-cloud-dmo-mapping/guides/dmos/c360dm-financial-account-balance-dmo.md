---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4bfad5eecef240236e0b3fd408a008bcb3a4d72202207e8e690e97dd8638e02
title: Financial Account Balance DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-account-balance-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-account-balance-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b41756d6665ad1e0aa2baa94c60e05e9419a6a0ae79610134a3337cc3052b267
products:
  - Data 360
---
# Financial Account Balance DMO

The Financial Account Balance DMO represents the types of balances associated with a financial account.

## API Name

`ssot__FinancialAccountBalance__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Account Balance ID (`ssot_Id_c`).

## Relationships

| DMO Label                 | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ------------------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Financial Account Balance | Financial Account ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |

## Fields

| Label                        | API Name                        | Description                                | Data Type | Data Bundle or Origin    |
| ---------------------------- | ------------------------------- | ------------------------------------------ | --------- | ------------------------ |
| Amount                       | `ssot__Amount__c`               | The balance current value.                 | Number    | Financial Services Cloud |
| Currency                     | `ssot__Currency__c`             | The associated currency.                   | Text      | Financial Services Cloud |
| Description                  | `ssot__Description__c`          | The financial account balance description. | Text      | Financial Services Cloud |
| End Date                     | `ssot__EndDate__c`              | The balance end date.                      | Date Time | Financial Services Cloud |
| Financial Account Id         | `ssot__FinancialAccountId__c`   | The associated financial account.          | Text      | Financial Services Cloud |
| Financial Balance Type       | `ssot__FinancialBalanceType__c` | The financial balance type.                | Text      | Financial Services Cloud |
| Financial Account Balance ID | `ssot__Id__c`                   | The primary key.                           | Text      | Financial Services Cloud |
| Name                         | `ssot__Name__c`                 | The financial account balance name.        | Text      | Financial Services Cloud |
| Start Date                   | `ssot__StartDate__c`            | The balance start date.                    | Date Time | Financial Services Cloud |
