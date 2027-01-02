---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22d7a04089001dda7c4b26d7ef80aed2574ab02093f64dd0a273bbf6dad20d4b
title: "Salesforce CRM: Card Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-card.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-card.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 083067dd99d694e45234ec761d3e0805c03be9174c5d015e04597cebcdfd78c6
products:
  - Data 360
---
# Salesforce CRM: Card Mappings

These data mappings are for the Card DLO found in the Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the Card object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field      | DLO API Name                | DLO Field Data Type | DMO          | DMO Field Name |
| -------------- | --------------------------- | ------------------- | ------------ | -------------- |
| Active         | `FinServ__Active__c`        | boolean             | Payment Card |                |
| Bin Number     | `FinServ__BinNumber__c`     | double              | Payment Card |                |
| Id             |                             | id                  | Payment Card |                |
| Ownership TYpe | `FinServ__OwnershipType__c` | picklist            | Payment Card |                |
