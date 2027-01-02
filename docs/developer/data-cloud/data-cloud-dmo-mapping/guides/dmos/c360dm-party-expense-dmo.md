---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 903f0a714597965de2e45e4ae80342e4e7ae4b847fd049274eef4098224a64ce
title: Party Expense DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-party-expense-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-party-expense-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5727a5cd709144fb728e345a4d6a2b064ab54e048ff2db49d7be4c0e9531ab9
products:
  - Data 360
---
# Party Expense DMO

The Party Expense DMO represents the expense incurred by an individual or account.

## API Name

`ssot__PartyExpense_dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Party Expense ID (`ssot_Id_c`).

## Relationships

| DMO Label     | DMO Field Label | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ------------- | --------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Party Expense | Payee Id        | Many To One (N:1) | Party             | Id                      | Financial Services Cloud |
| Party Expense | Payer Id        | Many To One (N:1) | Party             | Id                      | Financial Services Cloud |

## Fields

| Label                       | API Name                            | Description                                                   | Data Type | Data Bundle or Origin    |
| --------------------------- | ----------------------------------- | ------------------------------------------------------------- | --------- | ------------------------ |
| Description                 | `ssot__Description__c`              | The description of the expense.                               | Text      | Financial Services Cloud |
| End Date Time               | `ssot__EndDateTime__c`              | The end date and time of the expense.                         | Date Time | Financial Services Cloud |
| Expense Recurrence Interval | `ssot__ExpenseRecurrenceInterva__c` | Specifies the interval after which the expense is incurred.   | Text      | Financial Services Cloud |
| Expense Status              | `ssot__ExpenseStatus__c`            | The status of the expense.                                    | Text      | Financial Services Cloud |
| Expense Type                | `ssot__ExpenseType__c`              | The type of the expense.                                      | Text      | Financial Services Cloud |
| Is Self Paid                | `ssot__IsSelfPaid__c`               | Indicates whether the expense is paid by the party.           | Boolean   | Financial Services Cloud |
| Name                        | `ssot__Name__c`                     | The name of the party expense.                                | Text      | Financial Services Cloud |
| Party Expense Id            | `ssot__PartyExpenseId__c`           | Primary key.                                                  | Text      | Financial Services Cloud |
| Payee                       | `ssot__Payee__c`                    | The related payer party that receives the payment.            | Text      | Financial Services Cloud |
| Payer                       | `ssot__Payer__c`                    | The related payer party that is obligated to pay the expense. | Text      | Financial Services Cloud |
| Start Date Time             | `ssot__StartDateTime__c`            | The state date and time of the expense.                       | Date Time | Financial Services Cloud |
| Total Amount                | `ssot__TotalAmount__c`              | The total expense amount.                                     | Number    | Financial Services Cloud |
