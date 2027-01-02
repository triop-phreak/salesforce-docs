---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78f8e727338bd9fe60d036f0d519dd5c0bfca1fc3af23e75ab263b418325abda
title: Party Income DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-party-income-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-party-income-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 516f69aaa1a7300aa9cbb1228950a3f649493ab031026197010d6041cd0c4bdc
products:
  - Data 360
---
# Party Income DMO

The Party Income DMO represents the income of an individual or a business. Income can come from salaries, commissions, fees, or rental properties.

## API Name

`ssot__PartyIncome_dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Party Income ID (`ssot_Id_c`).

## Relationships

| DMO Label    | DMO Field Label        | Cardinality       | Related DMO Label     | Related DMO Field Label | Data Bundle or Origin    |
| ------------ | ---------------------- | ----------------- | --------------------- | ----------------------- | ------------------------ |
| Party Income | Party Id               | Many To One (N:1) | Party                 | Id                      | Financial Services Cloud |
| Party Income | Party Income Source Id | Many To One (N:1) | Party Financial Asset | Id                      | Financial Services Cloud |
| Party Income | Party Income Source Id | Many To One (N:1) | Person Employment     | Id                      | Financial Services Cloud |
| Party Income | Party Income Source Id | Many To One (N:1) | Application           | Id                      | Financial Services Cloud |
| Party Income | Employer Id            | Many To One (N:1) | Account               | Id                      | Financial Services Cloud |
| Party Income | Employer               | Many To One (N:1) | Account               | Id                      | Financial Services Cloud |
| Party Income | Party Income Source Id | Many To One (N:1) | Claim                 | Id                      | Financial Services Cloud |

## Fields

| Label                           | API Name                               | Description                                                         | Data Type | Data Bundle or Origin    |
| ------------------------------- | -------------------------------------- | ------------------------------------------------------------------- | --------- | ------------------------ |
| Change Reason                   | `ssot__ChangeReason__c`                | Specifies the reason for an income change.                          | Text      | Financial Services Cloud |
| Employer                        | `ssot__Employer__c`                    | The party income employer.                                          | Text      | Financial Services Cloud |
| Employer Address                | `ssot__EmployerAddress__c`             | The address of the employer.                                        | Text      | Financial Services Cloud |
| Employer Name                   | `ssot__EmployerName__c`                | The name of the employer.                                           | Text      | Financial Services Cloud |
| Employer Phone                  | `ssot__EmployerPhone__c`               | The phone number of the employer.                                   | Text      | Financial Services Cloud |
| End Date Time                   | `ssot__EndDateTime__c`                 | The end date and time of the income.                                | Date Time | Financial Services Cloud |
| Income Amount                   | `ssot__IncomeAmount__c`                | The amount of the income.                                           | Number    | Financial Services Cloud |
| Income Frequency                | `ssot__IncomeFrequency__c`             | The frequency of the income.                                        | Text      | Financial Services Cloud |
| Income Loss Percent             | `ssot__IncomeLossPercent__c`           | The percentage difference between the income amount and net income. | Number    | Financial Services Cloud |
| Income Status                   | `ssot__IncomeStatus__c`                | The status of the income.                                           | Text      | Financial Services Cloud |
| Income Type                     | `ssot__IncomeType__c`                  | The type of income.                                                 | Text      | Financial Services Cloud |
| Job Title                       | `ssot__JobTitle__c`                    | The job title of the party.                                         |           | Financial Services Cloud |
| Name                            | `ssot__Name__c`                        | The name of the party income.                                       | Text      | Financial Services Cloud |
| Net Income                      | `ssot__NetIncome__c`                   | The next income of the party after deductions.                      | Number    | Financial Services Cloud |
| Party                           | `ssot__Party__c`                       | The related party.                                                  | Text      | Financial Services Cloud |
| Party Income Id                 | `ssot__PartyIncomeId__c`               | Primary key.                                                        | Text      | Financial Services Cloud |
| Party Income Source             | `ssot__PartyIncomeSource__c`           | The related party income source record.                             | Text      | Financial Services Cloud |
| Party Income Source Object Name | `ssot__PartyIncomeSourceObjectName__c` | The name of the source object.                                      | Text      | Financial Services Cloud |
| Start Date Time                 | `ssot__StartDateTime__c`               | The start date and time of the income.                              | Date Time | Financial Services Cloud |
