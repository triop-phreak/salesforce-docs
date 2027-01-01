---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd225ef192d3467e152f755feddcece4f10e0ff1cee571f785f63a01b33f1e7e
title: Experiment Cohort DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/experiment-cohort-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/experiment-cohort-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5a6f23daa9e8b88879c3d286f7d7c2d6d7fe4bedf732931165297aac559c243
products:
  - Salesforce Personalization
---
# Experiment Cohort DMO

The Experiment Cohort DMO defines the metadata of the cohorts in an experiment.

## Object API Name

`ssot__AbnExperimentCohort__dlm`

## Primary Key

Abn Experiment Cohort Id (`Id__c`)

## All Fields

| Field Name         | Field API Name        | Description                                                                                                  | Data Type |
| :----------------- | :-------------------- | :----------------------------------------------------------------------------------------------------------- | :-------- |
| AbnExperiment      | `AbnExperimentId__c`  | Identifier for the parent experiment.                                                                        | text      |
| Name               | `Name__c`             | The name of the experiment.                                                                                  | text      |
| Description        | `Description__c`      | Optional description for the experiment.                                                                     | text      |
| Developer Name     | `DeveloperName__c`    | The developer of the experiment.                                                                             | text      |
| IsControl          | `IsControl__c`        | Indicates if the cohort is a control cohort. An experiment can have only one controlling cohort.             | boolean   |
| Allocation Weight  | `AllocationWeight__c` | The weight of the cohort in an experiment. The total weight for all cohorts in an experiment must equal 100. | number    |
| Personalizer       | `PersonalizerId__c`   | Identifier for the personalization recommender.                                                              | text      |
| Last Modified Date | `LastModifiedDate__c` | The date when the experiment was last modified.                                                              | date      |
| Created Date       | `CreatedDate__c`      | The date when the experiment was created.                                                                    | date      |
