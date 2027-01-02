---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e52f1e967821af6ec3ac12581dad21df0dabf3796f613b5655c5183ce24e4842
title: Experimentation Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/experimentation-log-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/experimentation-log-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e7bc84e9d6c0fd5a90cd3c33b2cfb13e0e515d58223bebbfa2faa1569888b66
products:
  - Salesforce Personalization
---
# Experimentation Log DMO

The Experimentation Log Data Model Object (DMO) captures event data from personalization experiments.

## Object API Name

`ssot__AbnExperimentLog__dlm`

## Primary Key

Abn Experiment Log Id (`Id__c`)

## All Fields

| Field Name               | Field API Name                 | Description                                                                                                                                 | Data Type |
| :----------------------- | :----------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ | :-------- |
| Personalization Point    | `PersonalizationPointId__c`    | The identifier for the personalization point.                                                                                               | text      |
| Personalization Decision | `PersonalizationDecisionId__c` | The identifier for the personalization decision.                                                                                            | text      |
| Personalization Id       | `PersonalizationId__c`         | The identifier for the personalized response sent to a specific personalization point.                                                      | text      |
| Request id               | `Requestid__c`                 | The identifier for the experimentation request sent to the experimentation pipeline.                                                        | text      |
| Request DateTime         | `RequestDateTime__c`           | The date and time the experimentation request was made.                                                                                     | dateTime  |
| Individual               | `Individualid__c`              | The identifier for the individual DMO.                                                                                                      | text      |
| Unified Individual       | `UnifiedIndividualId__c`       | The identifier for the unified individual.                                                                                                  | text      |
| Experiment               | `AbnExperimentId__c`           | The identifier for the experiment.                                                                                                          | text      |
| Experiment Cohort        | `AbnExperimentCohortId__c`     | The identifier for the cohort assigned to the experiment.                                                                                   | text      |
| Treatment Value          | `TreatmentValueText__c`        | The dynamic value populated based on the personalization type and experiment source.                                                        | text      |
| Pool Assignment          | `PoolAssignmentNumber__c`      | The pool a user is assigned to. A user is assigned to a cohort and a pool within the cohort when the user makes an experimentation request. | number    |
| Tracking Key             | `TrackingKeyText__c`           | The Global Unique Identifier (GUID) for tracking engagement events across Personalization API calls.                                        | text      |
