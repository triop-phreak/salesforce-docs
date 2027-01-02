---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 258941aca70a7fed6848816a94a1c1723f5956b782cdd6c8d57686340539950a
title: Financial Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-application-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-application-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39dc0fc9a53bcf3bdc454e43d2cfd0b9e6453b6f364b92aee7b416fd18a529c0
products:
  - Data 360
---
# Financial Application DMO

The Financial Application DMO represents standard data entry structure used to request something for financial purposes, such as a loan.

## API Name

`ssot__FinancialApplication_dlm`

## Category

Profile

## Primary Subject Area

Application Form

## Primary Key Label

Financial Application ID (`ssot_Id_c`).

## Relationships

| DMO Label             | DMO Field Label                      | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin |
| --------------------- | ------------------------------------ | ----------------- | ----------------- | ----------------------- | --------------------- |
| Financial Application | Application Id                       | Many To One (N:1) | Application       | Id                      | Lending               |
| Financial Application | Lead Id                              | Many To One (N:1) | Lead              | Id                      | Lending               |
| Financial Application | Opportunity Id                       | Many To One (N:1) | Opportunity       | Id                      | Lending               |
| Financial Application | Third Party Loan Provider Account Id | Many To One (N:1) | Account           | Id                      | Lending               |

## Fields

| Label                             | API Name                                 | Description                                                                                            | Data Type | Data Bundle or Origin |
| --------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------ | --------- | --------------------- |
| Financial Application Id          | `ssot__Id__c`                            | The related financial account ID.                                                                      | Text      | Lending               |
| Name                              | `ssot__Name__c`                          | The related name.                                                                                      | Text      | Lending               |
| Application                       | `ssot__Application__c`                   | The related application.                                                                               | Text      | Lending               |
| Lead                              | `ssot__Lead__c`                          | The related lead.                                                                                      | Text      | Lending               |
| Opportunity                       | `ssot__Opportunity__c`                   | The related opportunity.                                                                               | Text      | Lending               |
| Third Party Loan Provider Account | `ssot__ThirdPartyLoanProviderAccount__c` | The related third-party loan provider account.                                                         | Text      | Lending               |
| App Intake Channel Type           | `ssot__AppIntakeChannelType__c`          | The related channel type used to submit the application. For example, customer, partner, and assisted. | Text      | Lending               |
| Total Debt To Income Percent      | `ssot__TotalDebtToIncomePercent__c`      | The total debt to income percentage.                                                                   | Number    | Lending               |
| Total Loan To Value Percent       | `ssot__TotalLoanToValuePercent__c`       | The total loan to value percentage.                                                                    | Number    | Lending               |
| Total Expense To Income Ratio     | `ssot__TotalExpenseToIncomeRatio__c`     | The total expense to income ratio.                                                                     | Number    | Lending               |
