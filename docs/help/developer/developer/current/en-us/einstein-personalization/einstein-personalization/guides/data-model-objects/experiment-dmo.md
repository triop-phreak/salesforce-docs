---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b27193a77c39b7a63fe99cae11c4267737ecf2fb19a8b90294825f707ea6c74
title: Experiment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/experiment-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/experiment-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 736d29e830f76d810aace8aa02582b7bcff2057eddd21231dd7271bdc249a408
products:
  - Salesforce Personalization
---
# Experiment DMO

The Experiment DMO defines the metadata of the experiments.

## Object API Name

`ssot__AbnExperiment__dlm`

## Primary Key

Abn Experiment Id (`Id__c`)

## All Fields

| Field Name                  | Field API Name                 | Description                                                                                                                                        | Data Type |
| :-------------------------- | :----------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- | :-------- |
| Name                        | `Name__c`                      | The name of the experiment.                                                                                                                        | text      |
| Description                 | `Description__c`               | Optional description for the experiment.                                                                                                           | text      |
| Developer Name              | `DeveloperName__c`             | The developer of the experiment.                                                                                                                   | text      |
| Started Date Time           | `StartedDateTime__c`           | The date and time the experiment started, if applicable.                                                                                           | dateTime  |
| Stopped Date Time           | `StoppedDateTime__c`           | The date and time the experiment stopped, if applicable.                                                                                           | dateTime  |
| Experiment State            | `ExperimentState__c`           | The user-configurable state of the experiment.                                                                                                     | text      |
| Personalization Schema      | `PersonalizationSchemaId__c`   | The schema of the experiment if the experiment uses a custom schema.                                                                               | text      |
| Personalization Schema Type | `PersonalizationSchemaType__c` | The schema of the experiment if the experiment uses a standard schema.                                                                             | text      |
| External Source Id          | `ExternalSourceId__c`          | The link to the external data source system from where the record originated, if applicable.                                                       | text      |
| Profile Data Graph          | `ProfileDataGraphId__c`        | The profile data graph. This value is required only if the experiment has recommendation cohorts.                                                  | text      |
| Primary Metric              | `PrimaryMetric__c`             | The primary metric to evaluate the success of the experiment.                                                                                      | text      |
| Experiment Source           | `ExperimentSource__c`          | The builder or application in which the experiment is created. For example, Personalization App, CMS Content, Experience Builder, or Flow Builder. | text      |
