---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11a201d6a7edf888686769433ee7e95939e739fbbfad0449985d4e96663a1f58
title: Deposit Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-deposit-account-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-deposit-account-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c04f461e9eed8b3499bab3c5dab1bad5b7e7e6530b1030ffbaa78bc7c05455a6
products:
  - Data 360
---
# Deposit Account DMO

The Deposit Account DMO represents a subtype of a financial account, such as a savings account.

## API Name

`ssot__DepositAccount__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Deposit Account ID (`ssot_Id_c`).

## Relationships

| DMO Label         | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ----------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Deposit Account   | Financial Account ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |
| Financial Account | Deposit Account ID   | Many To One (N:1) | Deposit Account   | ID                      | Financial Services Cloud |

## Fields

| Label                      | API Name                          | Description                                | Data Type | Data Bundle or Origin    |
| -------------------------- | --------------------------------- | ------------------------------------------ | --------- | ------------------------ |
| Description                | `ssot__Description__c`            | The deposit account description.           | Text      | Financial Services Cloud |
| Financial Account ID       | `ssot__FinancialAccountID__c`     | The associated financial account.          | Text      | Financial Services Cloud |
| Deposit Account ID         | `ssot__Id__c`                     | The primary key.                           | Text      | Financial Services Cloud |
| Name                       | `ssot__Name__c`                   | The deposit account name.                  | Text      | Financial Services Cloud |
| Is Tax Free Saving Account | `ssot__isTaxFreeSavingAccount__c` | Indicates whether the account is tax free. | Text      | Financial Services Cloud |
