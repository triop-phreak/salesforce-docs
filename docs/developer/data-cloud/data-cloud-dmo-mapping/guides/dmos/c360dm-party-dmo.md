---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aafde8d5b4e97acacf891e7a9df391d07c4449d85a0172e402f9591a32f88b83
title: Party DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-party-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-party-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67853a954833e309bf11d5273cc9e624badc6ef84f4d31d5de5b093bab4597cc
products:
  - Data 360
---
# Party DMO

The Party DMO represents information about your contacts or clients.

## API Name

`ssot__Party__dlm`

## Category

Profile

## Primary Subject Area

Party

## Primary Key Label

Party ID (`ssot_Id_c`).

## Relationships

| DMO Label                          | DMO Field Label | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ---------------------------------- | --------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Party                              | Individual ID   | Many To One (N:1) | Individual        | ID                      | Financial Services Cloud |
| Party                              | Organization ID | Many To One (N:1) | Organization ID   | ID                      | Financial Services Cloud |
| Account                            | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Authorization Form Consent         | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Communication Subscription Consent | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Contact Point Consent              | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Contact Point Type Consent         | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Contact Point                      | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Coupon                             | Customer ID     | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Engagement Channel Type Consent    | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Financial Goal Party               | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Financial Plan                     | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Individual                         | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Lead                               | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Loyalty Program Member             | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Organization                       | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Consent                      | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Expense                      | Payee ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Expense                      | Player ID       | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Financial Asset              | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Financial Liability          | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Identification               | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Income                       | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Interest Tag                 | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Role                         | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Party Web Address                  | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Payment Method                     | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Privacy Consent                    | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |
| Shopping Card                      | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |

## Fields

| Label                       | API Name                            | Description                                                      | Data Type | Data Bundle or Origin    |
| --------------------------- | ----------------------------------- | ---------------------------------------------------------------- | --------- | ------------------------ |
| Borrower Rating ID          | `ssot__BorrowerRatingId__c`         | The party’s borrowing history.                                   | Text      | Financial Services Cloud |
| Credit Rating ID            | `ssot__CreditRatingId__c`           | The party’s credit rating.                                       | Test      | Financial Services Cloud |
| Credit Score Number         | `ssot__CreditScoreNumber__c`        | The party’s credit score.                                        | Number    | Financial Services Cloud |
| Lifetime Asset Value Amount | `ssot__LifetimeAssetValueAmount__c` | The party’s lifetime net asset value to a financial institution. | Number    | Financial Services Cloud |
