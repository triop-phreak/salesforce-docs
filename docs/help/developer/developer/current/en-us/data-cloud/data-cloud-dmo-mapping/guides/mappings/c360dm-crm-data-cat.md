---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 247798b2385b3b9c413508f0bef5f2146c7dab383c7f6939f4e5ce44aeb991c1
title: "Salesforce CRM: Data Category Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-data-cat.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-data-cat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd43f950f41f2b73f475e73f1792079b7b60af5c7f23a09d6d8076e3738fdefb
products:
  - Data 360
---
# Salesforce CRM: Data Category Mapping

These data mappings are for the DataCategory DLO found in the Knowledge bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Knowledge: Used with Service Intelligence

## DLO to DMO Mapping

These data mappings relate to the DataCategory object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field           | DLO Field API Name       | DLO Field Data Type | DMO      | DMO Field Name        | Additional Details |
| ------------------- | ------------------------ | ------------------- | -------- | --------------------- | ------------------ |
| Data Category ID    | `Id__c`                  | text                | Category | Category Id           | Primary Key        |
| Developer Name      | `DeveloperName__c`       | text                | Category | Name                  |                    |
| IsKnowledgeCategory | `IsKnowledgeCategory__c` | text                | Category | Is Knowledge Category |                    |
| Label               | `MasterLabel__c`         | text                | Category | Label                 |                    |
| ParentCategoryId    | `ParentCategoryId__c`    | text                | Category | Parent Category       |                    |
| Sort Order          | `SortOrder__c`           | text                | Category | Sort Order            |                    |
