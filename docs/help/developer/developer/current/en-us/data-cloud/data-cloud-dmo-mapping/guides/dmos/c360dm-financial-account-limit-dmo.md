---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf894fff6168822204ea4efe3df0d23c526b663c4727a9470b41ae690dc55560
title: Financial Account Limit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-account-limit-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-account-limit-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b49d06760e4178f9bd65a325e763cf4cfde4cca19ad07b5f935f4c2073132f8b
products:
  - Data 360
---
# Financial Account Limit DMO

The Financial Account Limit DMO represents the limits associated with a financial account.

## API Name

`ssot__FinancialAccountLimit__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Account Limit ID (`ssot_Id_c`).

## Relationships

| DMO Label               | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ----------------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Financial Account Limit | Financial Account ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |

## Fields

| Label                      | API Name                      | Description                             | Data Type | Data Bundle or Origin    |
| -------------------------- | ----------------------------- | --------------------------------------- | --------- | ------------------------ |
| Amount                     | `ssot__Amount__c`             | The currency value of the limit amount. | Number    | Financial Services Cloud |
| Currency                   | `ssot__Currency__c`           | The associated currency.                | Text      | Financial Services Cloud |
| Description                | `ssot__Description__c`        | The financial account limit.            | Text      | Financial Services Cloud |
| End Date                   | `ssot__EndDate__c`            | The limit end date.                     | Date Time | Financial Services Cloud |
| Financial Account Id       | `ssot__FinancialAccountId__c` | The associated financial account.       | Text      | Financial Services Cloud |
| Financial Limit Type       | `ssot__FinancialLimitType__c` | The financial limit type.               | Text      | Financial Services Cloud |
| Financial Account Limit ID | `ssot__Id__c`                 | The primary key.                        | Text      | Financial Services Cloud |
| Name                       | `ssot__Name__c`               | The financial account limit name.       | Text      | Financial Services Cloud |
| Start Date                 | `ssot__StartDate__c`          | The limit start date.                   | Date Time | Financial Services Cloud |
