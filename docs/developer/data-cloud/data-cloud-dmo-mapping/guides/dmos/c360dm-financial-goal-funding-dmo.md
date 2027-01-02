---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12e60f34fec6fb4acf6abfeb89aa877341df65c47adcffd1c02324dd60217a1a
title: Financial Goal Funding DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-goal-funding-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-goal-funding-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ec1c475d6eb80bbae4cfaacf3566cbbab4408709ce49a68ebd59e33dc01606f
products:
  - Data 360
---
# Financial Goal Funding DMO

The Financial Goal Funding DMO represents a financial goal of an individual or person account that requires funding.

## API Name

`ssot__FinancialGoalFunding_dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Goal Funding ID (`ssot_Id_c`).

## Relationships

| DMO Label              | DMO Field Label     | Cardinality       | Related DMO Label     | Related DMO Field Label | Data Bundle or Origin    |
| ---------------------- | ------------------- | ----------------- | --------------------- | ----------------------- | ------------------------ |
| Financial Goal Funding | Financial Goal Id   | Many To One (N:1) | Financial Goal        | Id                      | Financial Services Cloud |
| Financial Goal Funding | Financial Source Id | Many To One (N:1) | Financial Account     | Id                      | Financial Services Cloud |
| Financial Goal Funding | Financial Source Id | Many To One (N:1) | Party Financial Asset | Id                      | Financial Services Cloud |

## Fields

| Label                     | API Name                          | Description                                                                               | Data Type | Data Bundle or Origin    |
| ------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------- | --------- | ------------------------ |
| Financial Goal            | `ssot__FiancialGoal__c`           | Specifies to the Financial Goal.                                                          | Text      | Financial Services Cloud |
| Financial Goal Funding Id | `ssot__FinancialGoalFundingId__c` | Primary key.                                                                              | Text      | Financial Services Cloud |
| Funding Source            | `ssot__FundingSource__c`          | Represents the reference to funding source. A financial account or asset held by a party. | Text      | Financial Services Cloud |
| Funding Source Object     | `ssot__FundingSourceObject__c`    | Name of the funding source object.                                                        | Text      | Financial Services Cloud |
