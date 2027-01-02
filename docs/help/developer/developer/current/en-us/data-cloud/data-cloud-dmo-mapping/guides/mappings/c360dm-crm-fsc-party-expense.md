---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fee40b26711c68945df2037cdc7603c28fc883eb37a707ac9d656d06ea39cc86
title: "Salesforce CRM: Party Expense Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-party-expense.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-party-expense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef82438bbae2f863b27e3df9b8f2b6fdddf6d455cd943cd1b94a036e03e2a5a1
products:
  - Data 360
---
# Salesforce CRM: Party Expense Mappings

These data mappings are for the PartyExpense DLO found in the Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the PartyExpense object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field           | DLO API Name                     | DLO Field Data Type | DMO           | DMO Field Name      |
| ------------------- | -------------------------------- | ------------------- | ------------- | ------------------- |
| End Date Time       | `FinServ__EndDateTime__c`        | Date/Time           | Party Expense | End Date            |
| Name                | `FinServ__Name__c`               | Number              | Party Expense | Name                |
| Party Expense Id    | `FinServ__PartyExpenseId__c`     | Id                  | Party Expense | Id                  |
| Start Date Time     | `FinServ__StartDateTime__c`      | Date/Time           | Party Expense | Start Date          |
| Recurrence Interval | `FinServ__RecurrenceInterval__c` | Picklist            | Party Expense | Recurrence Interval |
| Expense Status      | `FinServ__ExpenseStatus__c`      | Picklist            | Party Expense | Status              |
| Total Amount        | `FinServ__TotalAmount__c`        | Currency            | Party Expense | Total Amount        |
| Expense Type        | `FinServ__ExpenseType__c`        | Picklist            | Party Expense | Type                |
