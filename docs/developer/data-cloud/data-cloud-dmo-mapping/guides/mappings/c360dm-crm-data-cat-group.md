---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c2d2b15ac555177384aa00b5044dcee6a850c4992b474ac32af2cd3adab6cf1
title: "Salesforce CRM: Data Category Group Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-data-cat-group.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-data-cat-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acce43618d1fcab9e097af1cd9504cbc58f0ad9d40efdef7a132cd242b21e7ef
products:
  - Data 360
---
# Salesforce CRM: Data Category Group Mapping

These data mappings are for the DataCategoryGroup DLO found in the Knowledge bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Knowledge: Used with Service Intelligence

## DLO to DMO Mapping

These data mappings relate to the DataCategoryGroup object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field              | DLO Field API Name       | DLO Field Data Type | DMO      | DMO Field Name        | Additional Details |
| ---------------------- | ------------------------ | ------------------- | -------- | --------------------- | ------------------ |
| Data Category Group ID | `Id__c`                  | text                | Category | Category Id           | Primary Key        |
| Developer Name         | `DeveloperName__c`       | text                | Category | Name                  |                    |
| IsKnowledgeCategory    | `IsKnowledgeCategory__c` | text                | Category | Is Knowledge Category |                    |
| IsRootCategory         | `IsRootCategory__c`      | text                | Category | Is Root Category      |                    |
| Label                  | `MasterLabel__c`         | text                | Category | Label                 |                    |
| Status                 | `Status__c`              | text                | Category | Category Status       |                    |
