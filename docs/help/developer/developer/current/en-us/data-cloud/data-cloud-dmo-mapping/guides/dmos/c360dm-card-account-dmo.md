---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97ffa1844f2340f29530e8cc08a7ab9d6efac7c2ee890df2560139f9f90f4dfd
title: Card Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-card-account-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-card-account-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28fcd122b9be361dbe95c4504110c56a79fa7f9788e825dc2a64ca267e11bb92
products:
  - Data 360
---
# Card Account DMO

The Card Account DMO represents a financial tool offered by a bank as a type of loan, with a line of revolving credit that you can access through your card and your card's account.

## API Name

`ssot__CardAccount__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key

Card Account ID (`ssot__Id__c`)

## Relationships

| DMO Label         | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ----------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Card Account      | Financial Account ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |
| Financial Account | Card Account ID      | Many To One (N:1) | Card Account      | ID                      | Financial Services Cloud |

## Fields

| Label             | API Name                    | Description                          | Data Type | Data Bundle or Origin    |
| ----------------- | --------------------------- | ------------------------------------ | --------- | ------------------------ |
| Description       | `ssot__Description__c`      | The credit card account description. | Text      | Financial Services Cloud |
| Financial Account | `ssot__FinancialAccount__c` | The associated financial account.    | Text      | Financial Services Cloud |
| Card Account ID   | `ssot__Id__c`               | The primary key.                     | Text      | Financial Services Cloud |
| Name              | `ssot__Name__c`             | The credit card account. name.       | Text      | Financial Services Cloud |
