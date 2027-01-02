---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1658d99e3533253f380a87394db86c8b57f141ee3998ffb538928a12937f6fbb
title: "Salesforce CRM: Financial Goal Party Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-fin-goal-party.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-fin-goal-party.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 156c89852823ac8571eda13522b891c95a93a1b539b3089c2e4709388cf49e4b
products:
  - Data 360
---
# Salesforce CRM: Financial Goal Party Mappings

These data mappings are for the FinancialGoalParty DLO found in the Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the FinancialGoalParty object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field       | DLO API Name | DLO Field Data Type | DMO                  | DMO Field Name          |
| --------------- | ------------ | ------------------- | -------------------- | ----------------------- |
| FinancialGoalId |              | reference           | Financial Goal Party | Financial Goal          |
| Id              |              | reference           | Financial Goal Party | Financial Goal Party Id |
| Name            |              | id                  | Financial Goal Party | Name                    |
| AccountId       |              | text                | Financial Goal Party | Party                   |
