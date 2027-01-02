---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 647e998fc6901cf1cd6c79b0a7bbbf53f54930bbe9046292bf588fac62e661a6
title: Financial Security DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-security-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-security-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0e796de2f04dd51b26f4650d96f94d27829d03f99a49d17a21b128d9ff19ca2
products:
  - Data 360
---
# Financial Security DMO

The Financial Security DMO represents a financial holding in relation to an account or a financial account, such as securities, bonds, or mutual funds.

## API Name

`ssot__FinancialSecurity__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Security (`ssot_Id_c`).

## Relationships

| DMO Label         | DMO Field Label    | Cardinality       | Related DMO Label  | Related DMO Field Label | Data Bundle or Origin    |
| ----------------- | ------------------ | ----------------- | ------------------ | ----------------------- | ------------------------ |
| Financial Holding | Financial Security | Many To One (N:1) | Financial Security | ID                      | Financial Services Cloud |

## Fields

| Label                 | API Name                      | Description                             | Data Type | Data Bundle or Origin    |
| --------------------- | ----------------------------- | --------------------------------------- | --------- | ------------------------ |
| Currency              | `ssot__Currency__c`           | The currency associated with the price. | Text      | Financial Services Cloud |
| Description           | `ssot__Description__c`        | The financial security description.     | Text      | Financial Services Cloud |
| Financial Exchange    | `ssot__FinancialExchange__c`  | The financial exchange description.     | Text      | Financial Services Cloud |
| Financial Security ID | `ssot__Id__c`                 | The primary key.                        | Text      | Financial Services Cloud |
| Name                  | `ssot__Name__c`               | The financial security name.            | Text      | Financial Services Cloud |
| Price Amount          | `ssot__PriceAmount__c`        | The current price of the security.      | Number    | Financial Services Cloud |
| Security Identifer    | `ssot__SecurityIdentifier__c` | The security identifier.                | Text      | Financial Services Cloud |
