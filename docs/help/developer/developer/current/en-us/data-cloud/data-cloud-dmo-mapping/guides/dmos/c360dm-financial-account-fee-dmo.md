---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd74ac8b66511f9dcd52e13ff53683f5575c69488e676163c0b81a6e0cd437d8
title: Financial Account Fee DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-account-fee-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-account-fee-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccefb405b1b255ad4b4636342c74b27e1c1bb0bc021d6d53ace8bb3329c946be
products:
  - Data 360
---
# Financial Account Fee DMO

The Financial Account Fee DMO represents fees associated with a financial account.

## API Name

`ssot__FinancialAccountFee__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Account Fee ID (`ssot_Id_c`).

## Relationships

| DMO Label             | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| --------------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Financial Account Fee | Financial Account ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |

## Fields

| Label                    | API Name                      | Description                                  | Data Type | Data Bundle or Origin    |
| ------------------------ | ----------------------------- | -------------------------------------------- | --------- | ------------------------ |
| Amount                   | `ssot__Amount__c`             | The financial account fee amount.            | Number    | Financial Services Cloud |
| Currency                 | `ssot__Currency__c`           | The financial account fee currency.          | Text      | Financial Services Cloud |
| Description              | `ssot__Description__c`        | The financial account fee description.       | Text      | Financial Services Cloud |
| End Date                 | `ssot__EndDate__c`            | The end date of the limit.                   | Date Time | Financial Services Cloud |
| Financial Account Id     | `ssot__FinancialAccountId__c` | The associated financial account.            | Text      | Financial Services Cloud |
| Financial Fee Type       | `ssot__FinancialFeeType__c`   | The financial account fee type.              | Text      | Financial Services Cloud |
| Financial Account Fee ID | `ssot__Id__c`                 | The primary key.                             | Text      | Financial Services Cloud |
| Name                     | `ssot__Name__c`               | The financial account fee name.              | Text      | Financial Services Cloud |
| Start Date               | `ssot__StartDate__c`          | The start date of the financial account fee. | Date Time | Financial Services Cloud |
