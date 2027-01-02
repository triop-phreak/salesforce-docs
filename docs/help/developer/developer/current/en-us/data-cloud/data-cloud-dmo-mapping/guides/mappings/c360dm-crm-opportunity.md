---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0000cb62b849adb223b2f0109dd5c13ae2dc45efd14427c6776f6d4f13e5da29
title: "Salesforce CRM: Opportunity Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-opportunity.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-opportunity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a73a7863537a5e98867669111b165c644db4adccd62b2624fea19605fad8d1c
products:
  - Data 360
---
# Salesforce CRM: Opportunity Mapping

These data mappings are for the Opportunity DLO found in the Sales bundle of the Salesforce CRM Connector for Data 360.

## Data Bundle

Sales Cloud

## DLO to DMO Mapping

These data mappings relate to the Opportunity object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field          | DLO Field API Name    | DLO Field Data Type | DMO         | DMO Field Name     | Additional Details |
| ------------------ | --------------------- | ------------------- | ----------- | ------------------ | ------------------ |
| Account ID         | `AccountId__c`        | text                | Opportunity | CustomerAccount    |                    |
| Amount             | `Amount__c`           | number              | Opportunity | Total Amount       |                    |
| Close Date         | `CloseDate__c`        | dateTime            | Opportunity | Close Date         |                    |
| Created Date       | `CreatedDate__c`      | dateTime            | Opportunity | Created Date       |                    |
| Description        | `Description__c`      | text                | Opportunity | Description        |                    |
| Last Modified Date | `LastModifiedDate__c` | dateTime            | Opportunity | Last Modified Date |                    |
| Lead Source        | `LeadSource__c`       | text                | Opportunity | Lead Source        |                    |
| Name               | `Name__c`             | text                | Opportunity | Name               |                    |
|                    |                       |                     |             | Opportunity Name   |                    |
| Next Step          | `NextStep__c`         | text                | Opportunity | Next Step          |                    |
| Opportunity ID     | `Id__c`               | text                | Opportunity | Opportunity ID     | Primary Key        |
| Opportunity Type   | `Type__c`             | text                | Opportunity | Opportunity Type   |                    |
| Owner ID           | `OwnerId__c`          | text                | Opportunity | OwnerUser          |                    |
| Stage              | `StageName__c`        | Text                | Opportunity | Opportunity Stage  |                    |
