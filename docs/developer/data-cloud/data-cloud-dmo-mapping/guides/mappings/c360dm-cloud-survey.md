---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b12a756cff8846b9b1bba6aa26ecdd376782a852998bb6c9b483cb4bbd52ae5
title: "Salesforce CRM: Survey Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-cloud-survey.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-cloud-survey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fbb4b9cec50e6228ded68bb5f1d705562ea51d7ad144ba875711dfd873c1b60
products:
  - Data 360
---
# Salesforce CRM: Survey Mapping

These data mappings are for the Survey DLO found in the Services bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

These mappings are used to power Service Intelligence visualizations of contact center performance metrics.

Bundle:

- Service Cloud

## DLO to DMO Mapping

These data mappings relate to the Survey object used with the CRM connector. You can add or customize the data mappings.

| DLO Field          | DLO Field API Name    | DLO Field Data Type | DMO    | DMO Field Name        | Additional Details |
| ------------------ | --------------------- | ------------------- | ------ | --------------------- | ------------------ |
| Created Date       | `CreatedDate__c`      | dateTime            | Survey | Created Date          |                    |
| Developer Name     | `DeveloperName__c`    | text                | Survey | Name                  |                    |
| Last Modified Date | `LastModifiedDate__c` | dateTime            | Survey | Last Modified Date    |                    |
| Name               | `Name__c`             | text                | Survey | Description           |                    |
| Namespace Prefix   | `NamespacePrefix__c`  | text                | Survey | Name Prefix           |                    |
| Survey ID          |                       | text                | Survey | Survey ID             |                    |
| Survey Version ID  | `ActiveVersionId__c`  | text                | Survey | Active Survey Version |                    |
| Type               | `SurveyType__c`       | text                | Survey | Survey Type           |                    |
