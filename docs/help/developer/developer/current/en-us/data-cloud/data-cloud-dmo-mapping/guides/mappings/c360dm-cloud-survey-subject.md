---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54ba04ee71741851afa6775a899cb65c9e36eea321ff8bac8d03e948a8981c66
title: "Salesforce CRM: Survey Subject Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-cloud-survey-subject.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-cloud-survey-subject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cd7a10e73ae68023a52e925d44b2cded217d70b610022c5febb66360c9eb6b7
products:
  - Data 360
---
# Salesforce CRM: Survey Subject Mapping

These data mappings are for the SurveySubject DLO found in the Services bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

These mappings are used to power Service Intelligence visualizations of contact center performance metrics.

Bundle:

- Service Cloud

## DLO to DMO Mapping

These data mappings relate to the Survey Subject object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field              | DLO Field API Name     | DLO Field Data Type | DMO            | DMO Field Name        | Additional Details |
| ---------------------- | ---------------------- | ------------------- | -------------- | --------------------- | ------------------ |
| Created Date           | `CreatedDate__c`       | dateTime            | Survey Subject | Created Date          |                    |
| Last Modified Date     | `LastModifiedDate__c`  | dateTime            | Survey Subject | Last Modified Date    |                    |
| Name                   | `RecordName__c`        | text                | Survey Subject | Name                  |                    |
| Object Relationship ID | `Id__c`                | text                | Survey Subject | Survey Subject ID     | Primary Key        |
| Parent ID              | `ParentId__c`          | text                | Survey Subject | Survey Parent         |                    |
| Related ID             | `SubjectEntityType__c` | text                | Survey Subject | Survey Subject Object |                    |
| Subject ID             | `SubjectId__c`         | text                | Survey Subject | Survey Subject        |                    |
| Survey ID              | `SurveyId__c`          | text                | Survey Subject | Survey                |                    |
