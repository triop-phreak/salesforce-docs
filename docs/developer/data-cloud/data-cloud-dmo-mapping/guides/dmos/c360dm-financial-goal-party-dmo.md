---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf6da1a06821bd7a6abf6efc4aa95627f89c0759634788b221c539c6e83b88a0
title: Financial Goal Party DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-goal-party-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-goal-party-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad4951e59927f6214ee0620038084543714a12b80a4358ded1669152a67a6a5c
products:
  - Data 360
---
# Financial Goal Party DMO

The Financial Goal Party DMO represents an association between a financial goal with a related party.

## API Name

`ssot__FinancialGoalParty__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Goal Party ID (`ssot_Id_c`).

## Relationships

| DMO Label            | DMO Field Label   | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| -------------------- | ----------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Financial Goal Party | Financial Goal ID | Many To One (N:1) | Financial Goal    | ID                      | Financial Services Cloud |
| Financial Goal Party | Party ID          | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |

## Fields

| Label                   | API Name                   | Description                    | Data Type | Data Bundle or Origin    |
| ----------------------- | -------------------------- | ------------------------------ | --------- | ------------------------ |
| Financial Goal Party ID | `ssot__Id__c`              | The primary key.               | Text      | Financial Services Cloud |
| Name                    | `ssot__Name__c`            | The financial goal party name. | Text      | Financial Services Cloud |
| Financial Goal Id       | `ssot__FinancialGoalId__c` | The associated financial goal. | Text      | Financial Services Cloud |
| Party ID                | `ssot__PartyId__c`         | The associated party.          | Text      | Financial Services Cloud |
