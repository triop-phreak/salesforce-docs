---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5461eb6ee736e49030112a2554dffff13ce2a2b5c73b1f600955b591bee0b63
title: Financial Goal DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-goal-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-goal-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d08f81fedfc916ea83517c46bff7d336bd19aa5f36172f8f77f91ae6a844669a
products:
  - Data 360
---
# Financial Goal DMO

The Financial Goal DMO represents an amount of money needed to achieve a financial goal, such as education or a home purchase.

## API Name

`ssot__FinancialGoal__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Goal ID (`ssot_Id_c`).

## Relationships

| DMO Label            | DMO Field Label   | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| -------------------- | ----------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Financial Goal       | Financial Plan ID | Many To One (N:1) | Financial Plan    | ID                      | Financial Services Cloud |
| Financial Goal Party | Financial Goal ID | Many To One (N:1) | Financial Goal    | ID                      | Financial Services Cloud |

## Fields

| Label                           | API Name                               | Description                                                     | Data Type | Data Bundle or Origin    |
| ------------------------------- | -------------------------------------- | --------------------------------------------------------------- | --------- | ------------------------ |
| Actual Value Amount             | `ssot__ActualValueAmount__c`           | The actual value of the financial goal.                         | Number    | Financial Services Cloud |
| Completion Date                 | `ssot__CompletionDate__c`              | Completion date of the financial goal.                          | Date Time | Financial Services Cloud |
| Currency                        | `ssot__Currency__c`                    | Currency associated with the actual value.                      | Text      | Financial Services Cloud |
| Description                     | `ssot__Description__c`                 | Description of the financial goal.                              | Text      | Financial Services Cloud |
| Estimated Success Percent       | `ssot__EstimatedSuccessPercent__c`     | The success percentage that's estimated for the financial goal. | Number    | Financial Services Cloud |
| Financial Goal Status           | `ssot__FinancialGoalStatus__c`         | Reference to the financial goal status.                         | Text      | Financial Services Cloud |
| Financial Goal ID               | `ssot__FinancialGoalId__c`             | Reference to the primary key.                                   | Text      | Financial Services Cloud |
| Financial Goal Priority         | `ssot__FinancialGoalPriority__c`       | Priority of the financial goal.                                 | Text      | Financial Services Cloud |
| Financial Goal Type             | `ssot__FinancialGoalType__c`           | Reference to the financial goal type.                           | Text      | Financial Services Cloud |
| Financial Plan ID               | `ssot__FinancialPlanId__c`             | Reference to the associated financial plan.                     | Text      | Financial Services Cloud |
| Initial Value Amount            | `ssot__InitialValueAmount__c`          | Initial value of the financial goal.                            | Number    | Financial Services Cloud |
| Key Qualifier Financial Goal Id | `ssot__KeyQualifierFinancialGoalId__c` |                                                                 |
| Name                            | `ssot__Name__c`                        | Name of the financial goal.                                     | Text      | Financial Services Cloud |
| Party                           | `ssot__PartyId__c`                     | Reference to the related party.                                 | Text      | Financial Services Cloud |
| Start Date                      | `ssot__StartDate__c`                   | Start date of the financial goal.                               | Date Time | Financial Services Cloud |
| Target Date                     | `ssot__TargetDate__c`                  | Target date to achieve the financial goal.                      | Date Time | Financial Services Cloud |
| Target Value Amount             | `ssot__TargetValueAmount__c`           | Target value of the financial goal.                             | Number    | Financial Services Cloud |
