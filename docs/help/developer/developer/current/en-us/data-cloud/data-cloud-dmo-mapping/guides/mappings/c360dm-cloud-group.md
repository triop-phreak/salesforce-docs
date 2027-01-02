---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d6767d02e6cfe9b4f1124c92f8ebab891bfcb53fc15bcc6f920b2f0c3fbe05c
title: "Salesforce CRM: Group Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-cloud-group.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-cloud-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5eeacc0e50446e66331ac0b6e9eada027d5989999fcd1feebacc380f921a46b
products:
  - Data 360
---
# Salesforce CRM: Group Mapping

These data mappings are for the Group DLO found in the Services bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

These mappings are used to power Service Intelligence visualizations of contact center performance metrics.

Bundle:

- Service Cloud

## DLO to DMO Mapping

These data mappings relate to the Group object used with the CRM connector. You can add or customize the data mappings.

| DLO Field      | DLO Field API Name | DLO Field Data Type | DMO        | DMO Field     | Additional Details |
| -------------- | ------------------ | ------------------- | ---------- | ------------- | ------------------ |
| Developer Name | `DeveloperName__c` | text                | User Group | Name          |                    |
| Group ID       | `Id__c`            | text                | User Group | User Group ID | Primary Key        |
| Name           | `Name__c`          | text                | User Group | Alias         |                    |
| Related ID     | `RelatedId__c`     | text                | User Group | User Group    |                    |
