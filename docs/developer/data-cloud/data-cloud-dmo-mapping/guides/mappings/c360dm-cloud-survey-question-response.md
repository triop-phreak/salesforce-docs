---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f027e701ef95cc7ae768ce57f6ec50588badf884d7b7202c375c3a77aababde
title: "Salesforce CRM: Survey Question Response Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-cloud-survey-question-response.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-cloud-survey-question-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b8cc11f58c027b20048a7326a30838bc26c89d3aa3af8b81146576c2e4a0c59
products:
  - Data 360
---
# Salesforce CRM: Survey Question Response Mapping

These data mappings are for the SurveyQuestionResponse DLO found in the Services bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

These mappings are used to power Service Intelligence visualizations of contact center performance metrics.

Bundle:

- Service Cloud

## DLO to DMO Mapping

These data mappings relate to the Survey Question Response object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field                   | DLO Field API Name     | DLO Field Data Type | DMO                      | DMO Field Name           | Additional Details |
| --------------------------- | ---------------------- | ------------------- | ------------------------ | ------------------------ | ------------------ |
| Created Date                | `CreatedDate__c`       | dateTime            | Survey Question Response | Created Date             |                    |
| Data Type                   | `Datatype__c`          | text                | Survey Question Response | Data Type                |                    |
| Date Time Value             | `DateTimeValue__c`     | dateTime            | Survey Question Response | Date Time Value          |                    |
| Date Value                  | `DateValue__c`         | dateTime            | Survey Question Response | Date Value               |                    |
| Last Modified Date          | `LastModifiedDate__c`  | dateTime            | Survey Question Response | Last Modified Date       |                    |
| Name                        | `ResponseShortText__c` | text                | Survey Question Response | Name                     |                    |
| Number Value                | `NumberValue__c`       | text                | Survey Question Response | Number Value             |                    |
| Rank                        | `Rank__c`              | number              | Survey Question Response | Rank                     |                    |
| Response Value              | `ResponseValue__c`     | text                | Survey Question Response | Response Value           |                    |
| Survey Question ID          | `QuestionId__c`        | text                | Survey Question Response | Survey Question          |                    |
| Survey Question Response ID | `Id__c`                | text                | Survey Question Response | Survey Question Response | Primary Key        |
| Survey Response ID          | `ResponseId__c`        | text                | Survey Question Response | Survey Response          |                    |
| True of False               | `TrueOrFalse`          | text                | Survey Question Response | Boolean Value            |                    |
