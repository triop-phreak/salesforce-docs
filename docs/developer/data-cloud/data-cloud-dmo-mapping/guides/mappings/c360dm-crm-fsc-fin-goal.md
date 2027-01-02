---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec01f1f3b94d26284c815acc7bd39dfedb0336e5df667d0d3781e720cf86ffed
title: "Salesforce CRM: Financial Goal Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-fin-goal.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-fin-goal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21cfdacacc572c5206d89d7bae8751447a711ca556f31e290779249cd4277c58
products:
  - Data 360
---
# Salesforce CRM: Financial Goal Mappings

These data mappings are for the FinancialGoal DLO found in Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the FinancialGoal object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field      | DLO API Name | DLO Field Data Type | DMO            | DMO Field Name        |
| -------------- | ------------ | ------------------- | -------------- | --------------------- |
| ActualAmoun    |              | currency            | Financial Goal | Actual Value Amount   |
| CompletionDate |              | date                | Financial Goal | Completion Date       |
| Status         |              | picklist            | Financial Goal | Financial Goal Status |
| Type           |              | picklist            | Financial Goal | Financial Goal Type   |
| Id             |              | id                  | Financial Goal | Financial Goal Id     |
| InitialAmount  |              | currency            | Financial Goal | Initial Value Amount  |
| Name           |              | text                | Financial Goal | Name                  |
| TargetDate     |              | date                | Financial Goal | Target Date           |
| TargetAmount   |              | currency            | Financial Goal | Target Value Amount   |
