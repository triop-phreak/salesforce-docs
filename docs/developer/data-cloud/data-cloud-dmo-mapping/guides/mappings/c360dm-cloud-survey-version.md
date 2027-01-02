---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cd6f1e02a0da5296b2d3d5d8ffa12815e3dda3c236ac6ff6370d76dfce31ee2
title: "Salesforce CRM: Survey Version Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-cloud-survey-version.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-cloud-survey-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15d01c6ab17f278ff8ca69f2394114f53315796760e74ef030f9db02be584eae
products:
  - Data 360
---
# Salesforce CRM: Survey Version Mapping

These data mappings are for the SurveyVersion DLO found in the Services bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

These mappings are used to power Service Intelligence visualizations of contact center performance metrics.

Bundle:

- Service Cloud

## DLO to DMO Mapping

These data mappings relate to the Survey Version object used with the CRM connector. You can add or customize the data mappings.

| DLO Field          | DLO Field API Name    | DLO Field Data Type | DMO            | DMO Field Name     | Additional Details |
| ------------------ | --------------------- | ------------------- | -------------- | ------------------ | ------------------ |
| Created Date       | `CreatedDate__c`      | dateTime            | Survey Version | Created Date       |                    |
| Last Modified Date | `LastModifiedDate__c` | dateTime            | Survey Version | Last Modified Date |                    |
| Name               | `Name__c`             | text                | Survey Version | Name               |                    |
| Survey ID          | `SurveyId__c`         | text                | Survey Version | Survey             |                    |
| Survey Status      | `SurveyStatus__c`     | text                | Survey Version | Survey Status      |                    |
| Survey Version ID  | `Id__c`               | text                | Survey Version | Survey Version ID  | Primary Key        |
| Version Number     | `VersionNumber__c`    | number              | Survey Version | Version Number     |                    |
