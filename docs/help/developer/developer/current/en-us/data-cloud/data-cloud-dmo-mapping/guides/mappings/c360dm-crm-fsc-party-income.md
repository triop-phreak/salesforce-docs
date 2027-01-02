---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4da0e4597be1099d5ec0b8e296928e06e3478e78ff1ffa6e085d1cabfa5848ce
title: "Salesforce CRM: Party Income Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-party-income.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-party-income.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a87db2fe440d9c9d39ff21a68cf1a447d429f3dc621edb6744d94d429136ad8
products:
  - Data 360
---
# Salesforce CRM: Party Income Mappings

These data mappings are for the PartyIncome DLO found in the Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the PartyIncome object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field        | DLO API Name              | DLO Field Data Type | DMO         | DMO Field Name   |
| ---------------- | ------------------------- | ------------------- | ----------- | ---------------- |
| End Date Time    | `FinServ__ExpenseType__c` | Date/Time           | PartyIncome | End Date         |
| Income Amount    | `FinServ__ExpenseType__c` | Currency            | PartyIncome | Income Amount    |
| Income Frequency | `FinServ__ExpenseType__c` | Picklist            | PartyIncome | Income Frequency |
| Income Status    | `FinServ__ExpenseType__c` | Picklist            | PartyIncome | Income Status    |
| Income Type      | `FinServ__ExpenseType__c` | Picklist            | PartyIncome | Income Type      |
| Name             | `FinServ__ExpenseType__c` | Number              | PartyIncome | Name             |
| Party            | `FinServ__ExpenseType__c` | Lookup              | PartyIncome | Party Id         |
| Party Income Id  | `FinServ__ExpenseType__c` | Id                  | PartyIncome | Id               |
| Start Date Time  | `FinServ__ExpenseType__c` | Date/Time           | PartyIncome | Start Date       |
