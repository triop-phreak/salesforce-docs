---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b37bc401bdefa8aeea919b4bd264bfd7831353ef0cf79daf8b36a02e5b9d1319
title: "Salesforce CRM: Case Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-case.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-case.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3b48c903b854361b62f1bdfe7707375e8e3c25aa2c96c3866b4d65dac5cd69d
products:
  - Data 360
---
# Salesforce CRM: Case Mappings

After a data stream is deployed, the Salesforce CRM data bundle automatically maps data from Sales Cloud or Service Cloud to data model objects (DMO)s in Data 360. The Sales Cloud and Service Cloud bundles deploy mappings to Contact Point type DMOs. Identity Resolution uses the DMOs, which link multiple records into a unified customer profile.

## Usage and Data Bundles

These mappings are used for various purposes within these bundles. For Service Cloud, they’re used to power Service Intelligence visualizations of contact center performance metrics.

Bundles:

- Sales Cloud
- Service Cloud

## DLO to DMO Mapping

These data mappings relate to the Case object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field           | DLO Field API Name    | DLO Field Data Type | DMO  | DMO Field             | Additional Details |
| ------------------- | --------------------- | ------------------- | ---- | --------------------- | ------------------ |
| Account             |                       | text                | Case | Account               | Foreign Key        |
| Account ID          | `AccountId__c`        | text                | Case | Account               |                    |
| Case ID             | `Id__c`               | text                | Case | Case Id               | Primary Key        |
| Case Number         | `CaseNumber__c`       | text                | Case | Case Number           |                    |
| Case Origin         | `Origin__c`           | text                | Case | Case Creation Channel |                    |
| Case Reason         | `Reason__c`           | text                | Case | Case Closure Reason   |                    |
| Case Type           | `Type__c`             | text                | Case | Case Type             |                    |
| Closed              | `IsClosed__c`         | text                | Case | Closed                |                    |
| Closed Date         | `ClosedDate__c`       | dateTime            | Case | Closed DateTime       |                    |
| Closed When Created | `IsClosedOnCreate__c` | text                | Case | Closed when Created   |                    |
| Contact             | `ContactId__c`        | text                | Case | Account Contact       |                    |
| Created Date        | `CreatedDate__c`      | dateTime            | Case | Created Date          |                    |
| Date/Time Closed    |                       | dateTime            | Case | Closed Date Time      |                    |
| Description         | `Description__c`      | text                | Case | Description           |                    |
| Escalated           | `IsEscalated__c`      | text                | Case | Escalated             |                    |
| Internal Comments   | `Comments__c`         | text                | Case | Case Comments         |                    |
| Last Modified Date  | `LastModifiedDate__c` | dateTime            | Case | Last Modified Date    |                    |
| Owner ID            | `OwnerId__c`          | text                | Case | Assigned User         |                    |
| Parent Case ID      | `ParentId__c`         | text                | Case | Parent Case           |                    |
| Priority            | `Priority__c`         | text                | Case | Case Priority         |                    |
| Status              | `Status__c`           | text                | Case | Case Status           |                    |
| Subject             | `Subject__c`          | text                | Case | Subject               |                    |
| Type                |                       | text                | Case | Case Type             |                    |
