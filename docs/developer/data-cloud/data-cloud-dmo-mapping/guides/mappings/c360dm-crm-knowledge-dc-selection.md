---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33a1609733a1d0ef79856621f9fd143483880cedbd3d71abbcf960fcae0adc2e
title: "Salesforce CRM: Knowledge Data Category Selection Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-knowledge-dc-selection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-knowledge-dc-selection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 579aec8d2c5f0879b4608f5e6f0f4e21b36b432637567a94eaa111853f557ce6
products:
  - Data 360
---
# Salesforce CRM: Knowledge Data Category Selection Mapping

These data mappings are for the Knowledge_DataCategorySelection DLO found in the Knowledge bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle: This bundle is used for Service Intelligence visualizations of knowledge article metrics.

- Knowledge: Used with Service Intelligence

## DLO to DMO Mapping

These data mappings relate to the Knowledge_DataCategorySelection object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field                         | DLO Field API Name  | DLO Field Data Type | DMO                        | DMO Field Name                | Additional Details |
| --------------------------------- | ------------------- | ------------------- | -------------------------- | ----------------------------- | ------------------ |
| Data Catagory ID                  | `DataCategoryId__c` | text                | Knowledge Article Category | Category                      |                    |
| Entity Data Category Selection ID | `Id__c`             | text                | Knowledge Article Category | Knowledge Article Category Id | Primary Key        |
| Knowledge Article Version ID      | `ParentId__c`       | text                | Knowledge Article Category | Knowledge Article Version     |                    |
