---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1115e9b4489cce07484fc0abf576f8525d08a7603f01647d1e4a76298d76df48
title: "Salesforce CRM: Survey Page Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-cloud-survey-page.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-cloud-survey-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e65b936a69d1a49db3abda16a661250cba5a7cab570746dff3cb655c42c09f7b
products:
  - Data 360
---
# Salesforce CRM: Survey Page Mapping

These data mappings are for the SurveyPage DLO found in the Services bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

These mappings are used to power Service Intelligence visualizations of contact center performance metrics.

Bundle:

- Service Cloud

## DLO to DMO Mapping

These data mappings relate to the Survey Page object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field          | DLO Field API Name    | DLO Field Data Type | DMO                     | DMO Field Name             | Additional Details |
| ------------------ | --------------------- | ------------------- | ----------------------- | -------------------------- | ------------------ |
| Created Date       | `CreatedDate__c`      | dateTime            | Survey Question Section | Created Date               |                    |
| Developer Name     | `DeveloperName__c`    | text                | Survey Question Section | Name                       |                    |
| Display Order      | `DisplayOrder__c`     | number              | Survey Question Section | Display Order              |                    |
| Last Modified Date | `LastModifiedDate__c` | dateTime            | Survey Question Section | Last Modified Date         |                    |
| Name               | `Name__c`             | text                | Survey Question Section | Description                |                    |
| Survey Page ID     | `Id__c`               | text                | Survey Question Section | Survey Question Section ID | Primary Key        |
| Survey Version ID  | `SurveyVersionId__c`  | text                | Survey Question Section | Survey Version             |                    |
