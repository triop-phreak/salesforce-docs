---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 691ccd22a299b78c0727a4c73c1922e6bd51901f58af39b4dbbdbeafd069b947
title: Financial Account Party DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-account-party-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-account-party-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d28ef8efe63fa40783d6f1511a6a60d6dc65d571d0d27fb0905e14cc7d5c0c2e
products:
  - Data 360
---
# Financial Account Party DMO

The Financial Account Party DMO represents the role of an organization account or person account related to a financial account.

## API Name

`ssot__FinancialAccountParty__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Account Party ID (`ssot_Id_c`).

## Relationships

| DMO Label               | DMO Field Label      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ----------------------- | -------------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Financial Account Party | Account Contact ID   | Many To One (N:1) | Account Contact   | ID                      | Financial Services Cloud |
| Financial Account Party | Account ID           | Many To One (N:1) | Account           | ID                      | Financial Services Cloud |
| Financial Account Party | Financial Account ID | Many To One (N:1) | Financial Account | ID                      | Financial Services Cloud |

## Fields

| Label                      | API Name                        | Description                                                                           | Data Type | Data Bundle or Origin    |
| -------------------------- | ------------------------------- | ------------------------------------------------------------------------------------- | --------- | ------------------------ |
| Account Contact Id         | `ssot__AccountContactId__c`     | The associated contact.                                                               | Text      | Financial Services Cloud |
| Account ID                 | `ssot__AccountId__c`            | The associated account.                                                               | Text      | Financial Services Cloud |
| Description                | `ssot__Description__c`          | The financial account party description.                                              | Text      | Financial Services Cloud |
| Financial Account ID       | `ssot__FinancialAccountId__c`   | The associated financial account.                                                     | Text      | Financial Services Cloud |
| Financial Account Role     | `ssot__FinancialAccountRole__c` | The financial party role.                                                             | Text      | Financial Services Cloud |
| Financial Account Party ID | `ssot__Id__c`                   | The primary key.                                                                      | Text      | Financial Services Cloud |
| Name                       | `ssot__Name__c`                 | The financial account party name.                                                     | Text      | Financial Services Cloud |
| Is Active                  | `ssot__IsActive__c`             | Indicates if the association is active.                                               | Text      | Financial Services Cloud |
| Is Primary Owner           | `ssot__IsPrimaryOwner__c`       | Indicates whether the party is the primary owner of the associated financial account. | Text      | Financial Services Cloud |
